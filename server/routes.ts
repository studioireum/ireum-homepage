import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getChatResponse } from "./chatbot";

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

      // 콘솔에 메시지 로그 출력 (실제 이메일 전송 대신)
      console.log('\n=== 새로운 연락처 메시지 ===');
      console.log(`이름: ${name}`);
      console.log(`이메일: ${email}`);
      console.log(`제목: ${subject}`);
      console.log(`메시지: ${message}`);
      console.log(`받은 시간: ${new Date().toLocaleString('ko-KR')}`);
      console.log('================================\n');

      // 실제로는 여기서 이메일 전송 로직을 구현할 수 있습니다
      // 예: nodemailer 사용하여 whr0216@naver.com으로 메시지 전송

      res.json({ 
        success: true, 
        message: "메시지가 성공적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다." 
      });
    } catch (error) {
      console.log(`Contact API error: ${error}`);
      res.status(500).json({ error: "메시지 전송 중 오류가 발생했습니다." });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
