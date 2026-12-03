# ireum.kr 도메인 연결 가이드

도메인: **ireum.kr** (등록기관: 메가존(주) / hosting.kr — 호스팅케이알)
네임서버: ns1~ns4.hosting.co.kr

## 0. 현재 상태 (2026-12-03 확인)

| 항목 | 상태 |
| --- | --- |
| 도메인 등록 | 등록인 원혜령, 2025-07-21 등록, 2027-07-21 만료 |
| DNS A 레코드 (`@`) | `34.111.179.208` — 설정됨 |
| DNS TXT 레코드 (`@`) | `replit-verify=…` — Replit 도메인 인증용으로 설정됨 |
| `www.ireum.kr` | 레코드 없음 |
| 사이트 응답 | `https://ireum.kr` 접속 시 연결이 끊김 (ERR_CONNECTION_CLOSED) |

즉 **도메인과 DNS는 이미 Replit 배포에 맞게 설정되어 있고**, 남은 것은 Replit 쪽에서
앱을 배포하고 이 도메인을 앱에 붙이는 일입니다.

## 1. Replit 배포 (남은 작업)

1. Replit에서 이 프로젝트를 엽니다.
2. 우측 상단 **Deploy** → 배포 방식 확인 (`.replit`에 `autoscale`로 설정됨).
3. 배포 전 **Secrets**에 아래 값을 넣습니다.
   - `DATABASE_URL` (PostgreSQL)
   - `ADMIN_PASSWORD` (관리자 페이지 비밀번호 — 새 값으로)
   - `OPENAI_API_KEY`
   - `GMAIL_USER`, `GMAIL_APP_PASSWORD`
4. 배포가 끝나면 임시 주소(`https://<앱이름>.replit.app`)가 나옵니다. 이 주소로 사이트가 뜨는지 먼저 확인합니다.
5. 배포된 앱의 설정에서 **Custom domains** → `ireum.kr` 추가.
   - Replit이 요구하는 A 레코드(`34.111.179.208`)와 TXT(`replit-verify=…`)는 이미 등록되어 있으므로, 인증이 통과되면 바로 연결됩니다.
   - 인증용 TXT 값이 새로 발급되면 hosting.kr DNS 관리 화면에서 TXT 값만 교체합니다.
6. `www.ireum.kr`도 쓰려면 Replit이 안내하는 CNAME 값을 hosting.kr에 추가합니다.

## 1-1. 대안: Render로 배포할 경우

Replit 배포가 막혀 있을 때는 Render 무료 플랜으로 같은 사이트를 띄울 수 있습니다.
저장소에 `render.yaml`이 준비되어 있어 **New + → Blueprint → 이 저장소 선택** 만으로 배포됩니다.

1. Render에서 Blueprint 배포 → `ADMIN_PASSWORD` 값 입력 (메일 발송을 쓰려면 `GMAIL_USER`, `GMAIL_APP_PASSWORD`도)
2. 배포 후 `https://ireum-homepage.onrender.com` 접속 확인
3. hosting.kr DNS에서 `@` A 레코드를 Render가 안내하는 값으로 바꾸고, `www`는 CNAME으로 연결

주의: Render 무료 플랜은 15분 정도 접속이 없으면 잠들어서 첫 접속이 30~60초 걸립니다.
또한 서버 파일시스템이 재배포마다 초기화되므로 문의 내역은 `GMAIL_USER`/`GMAIL_APP_PASSWORD`를
설정해 메일로 받는 방식을 권장합니다.

## 2. DNS 설정 위치

- hosting.kr 로그인 → 도메인 관리 → `ireum.kr` → **DNS 관리(레코드 관리)**
- 수정할 값: `@` A 레코드, `@` TXT 레코드, (필요 시) `www` CNAME

## 3. SSL 인증서

- Replit이 커스텀 도메인 연결 시 인증서를 자동 발급합니다.
- DNS 전파 후 반영까지 보통 수 분 ~ 24시간.

## 4. 확인 방법

1. `https://ireum.kr` 접속 → 첫 화면이 뜨는지
2. `https://www.ireum.kr` (설정한 경우)
3. `https://ireum.kr/admin` → 관리자 로그인 화면이 뜨고, `ADMIN_PASSWORD`로 로그인되는지
4. 문의 폼에서 테스트 메시지 1건 전송 → 메일 수신 확인

## 5. 문제 해결

- **연결이 끊김(ERR_CONNECTION_CLOSED)**: Replit 쪽에 도메인이 등록되지 않았거나 앱이 배포 중지 상태일 때 나옵니다. Replit의 Custom domains 목록과 배포 상태를 확인하세요.
- **DNS가 안 바뀔 때**: hosting.kr에서 TTL을 300초로 낮춘 뒤 다시 확인.
- **인증서 오류**: 도메인 인증 TXT가 일치하는지 확인 후 24시간 기다립니다.

## 6. 완료 후 체크리스트

- [ ] Replit에 `ADMIN_PASSWORD` 등 Secrets 등록
- [ ] Replit 배포 완료 (임시 주소 접속 확인)
- [ ] Replit에 `ireum.kr` 커스텀 도메인 추가
- [ ] iruem.kr → **ireum.kr** 접속 가능
- [ ] www.ireum.kr 접속 가능 (설정한 경우)
- [ ] HTTPS 보안 연결 확인
- [ ] 모바일에서 접속 테스트
- [ ] 챗봇 정상 작동 확인
- [ ] 관리자 페이지 로그인 확인
