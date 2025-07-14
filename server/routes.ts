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

  const httpServer = createServer(app);

  return httpServer;
}
