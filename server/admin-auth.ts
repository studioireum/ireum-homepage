import type { Express, Request, Response, NextFunction } from "express";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * 관리자 인증.
 *
 * 비밀번호는 코드에 두지 않고 환경변수 ADMIN_PASSWORD 로만 받는다.
 * 로그인에 성공하면 서버가 임시 토큰을 발급하고, /api/messages 같은
 * 관리자 API 는 그 토큰이 있어야만 응답한다.
 */

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12시간
const MAX_ATTEMPTS = 10; // 15분 동안 IP 당 로그인 시도 횟수
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;

const tokens = new Map<string, number>(); // token -> 만료 시각(ms)
const attempts = new Map<string, { count: number; resetAt: number }>();

function adminPassword(): string | null {
  const value = (process.env.ADMIN_PASSWORD ?? "").trim();
  return value.length > 0 ? value : null;
}

/** 길이가 달라도 비교 시간이 비슷하도록 해시한 뒤 비교한다. */
function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a, "utf8").digest();
  const hb = createHash("sha256").update(b, "utf8").digest();
  return timingSafeEqual(ha, hb);
}

function issueToken(): string {
  const token = randomBytes(32).toString("hex");
  tokens.set(token, Date.now() + TOKEN_TTL_MS);
  return token;
}

function tokenIsValid(token: string): boolean {
  const now = Date.now();
  tokens.forEach((expiresAt, value) => {
    if (expiresAt <= now) tokens.delete(value);
  });
  const expiresAt = tokens.get(token);
  return typeof expiresAt === "number" && expiresAt > now;
}

function withinRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + ATTEMPT_WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= MAX_ATTEMPTS;
}

function tokenFromRequest(req: Request): string {
  const header = req.get("authorization") ?? "";
  if (header.toLowerCase().startsWith("bearer ")) {
    return header.slice(7).trim();
  }
  return (req.get("x-admin-token") ?? "").trim();
}

/** 관리자 전용 API 에 붙이는 미들웨어. 토큰이 없거나 만료면 401. */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!adminPassword()) {
    return res
      .status(503)
      .json({ error: "서버에 ADMIN_PASSWORD 환경변수가 설정되지 않았습니다." });
  }
  if (!tokenIsValid(tokenFromRequest(req))) {
    return res.status(401).json({ error: "관리자 인증이 필요합니다." });
  }
  next();
}

export function registerAdminAuth(app: Express) {
  // 로그인: 비밀번호가 맞으면 임시 토큰 발급
  app.post("/api/admin/login", (req, res) => {
    const expected = adminPassword();
    if (!expected) {
      return res
        .status(503)
        .json({ error: "서버에 ADMIN_PASSWORD 환경변수가 설정되지 않았습니다." });
    }

    const ip = req.ip ?? "unknown";
    if (!withinRateLimit(ip)) {
      return res
        .status(429)
        .json({ error: "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요." });
    }

    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!password || !safeEqual(password, expected)) {
      return res.status(401).json({ error: "비밀번호가 올바르지 않습니다." });
    }

    const token = issueToken();
    attempts.delete(ip);
    return res.json({ token, expiresIn: Math.floor(TOKEN_TTL_MS / 1000) });
  });

  // 로그아웃: 발급한 토큰을 서버에서 폐기
  app.post("/api/admin/logout", (req, res) => {
    const token = tokenFromRequest(req);
    if (token) tokens.delete(token);
    return res.json({ success: true });
  });

  // 저장된 토큰이 아직 살아 있는지 확인
  app.get("/api/admin/session", requireAdmin, (_req, res) => {
    return res.json({ ok: true });
  });
}
