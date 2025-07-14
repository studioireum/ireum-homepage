import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./chatbot";
import { sendContactEmail } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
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

      // 이메일 전송 시도
      const emailSent = await sendContactEmail({ name, email, subject, message });
      
      // 콘솔에도 백업용으로 기록
      console.log('\n=== 새로운 연락처 메시지 ===');
      console.log(`이름: ${name}`);
      console.log(`이메일: ${email}`);
      console.log(`제목: ${subject}`);
      console.log(`메시지: ${message}`);
      console.log(`받은 시간: ${new Date().toLocaleString('ko-KR')}`);
      console.log(`이메일 전송: ${emailSent ? '성공' : '실패'}`);
      console.log('================================\n');

      if (emailSent) {
        res.json({ 
          success: true, 
          message: "메시지가 whr0216@naver.com으로 성공적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다." 
        });
      } else {
        res.json({ 
          success: true, 
          message: "메시지가 접수되었습니다. 이메일 전송에 문제가 있어 관리자가 직접 확인 후 연락드리겠습니다." 
        });
      }
    } catch (error) {
      console.log(`Contact API error: ${error}`);
      res.status(500).json({ error: "메시지 전송 중 오류가 발생했습니다." });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
