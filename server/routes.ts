import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./chatbot";
import { sendContactEmail } from "./email";
import { saveMessageToFile, sendKakaoNotification, getRecentMessages } from "./notifications";
import { registerAdminAuth, requireAdmin } from "./admin-auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // 관리자 인증 (로그인·로그아웃). ADMIN_PASSWORD 환경변수 사용
  registerAdminAuth(app);

  // Chat API endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: "메시지가 필요합니다." });
      }

      const response = await getChatResponse(message);
      res.json({ response });
    } catch (error) {
      console.log(`Chat API error: ${error}`);
      res.status(500).json({ error: "서버 오류가 발생했습니다." });
    }
  });

  // Contact form API endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "모든 필드를 채워주세요." });
      }

      const contactData = { name, email, subject, message };
      
      // 여러 방법으로 알림 전송
      const emailSent = await sendContactEmail(contactData);
      const fileSaved = await saveMessageToFile(contactData);
      const notificationSent = await sendKakaoNotification(contactData);
      
      // 적어도 하나의 방법이 성공하면 OK
      const isSuccess = emailSent || fileSaved || notificationSent;
      
      if (isSuccess) {
        let successMessage = "메시지가 성공적으로 접수되었습니다.";
        
        if (emailSent) {
          successMessage = "메시지가 whr0216@naver.com으로 전송되었습니다.";
        } else if (fileSaved) {
          successMessage = "메시지가 시스템에 안전하게 저장되었습니다.";
        }
        
        successMessage += " 빠른 시일 내에 연락드리겠습니다.";
        
        res.json({ 
          success: true, 
          message: successMessage
        });
      } else {
        res.status(500).json({ 
          error: "메시지 저장에 실패했습니다. 직접 whr0216@naver.com으로 연락해주세요."
        });
      }
    } catch (error) {
      console.log(`Contact API error: ${error}`);
      res.status(500).json({ error: "메시지 전송 중 오류가 발생했습니다." });
    }
  });

  // 메시지 목록 조회 API (관리자용) — 로그인 토큰이 있어야만 응답
  app.get("/api/messages", requireAdmin, async (req, res) => {
    try {
      const messages = await getRecentMessages();
      res.json({ messages });
    } catch (error) {
      console.log(`Messages API error: ${error}`);
      res.status(500).json({ error: "메시지 조회 실패" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
