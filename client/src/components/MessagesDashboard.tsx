import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function MessagesDashboard() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDashboard, setShowDashboard] = useState(false);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/messages');
      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('메시지 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (showDashboard) {
      fetchMessages();
    }
  }, [showDashboard]);

  // 관리자만 볼 수 있도록 숨김 처리 (키보드 단축키로만 접근)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'M') {
        setShowDashboard(true);
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!showDashboard) {
    return null; // 일반 사용자에게는 버튼을 보여주지 않음
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[80vh] flex flex-col"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">받은 메시지</h2>
          <div className="flex space-x-2">
            <Button onClick={fetchMessages} variant="outline" size="sm">
              <i className="fas fa-refresh mr-2"></i>
              새로고침
            </Button>
            <Button onClick={() => setShowDashboard(false)} variant="outline" size="sm">
              <i className="fas fa-times"></i>
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-gray-500">
                <i className="fas fa-spinner fa-spin mr-2"></i>
                메시지를 불러오는 중...
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-gray-500 text-center">
                <i className="fas fa-inbox text-4xl mb-4"></i>
                <p>받은 메시지가 없습니다.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <Card key={message.id} className="border border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-gray-800">
                        {message.subject}
                      </CardTitle>
                      <span className="text-sm text-gray-500">
                        {new Date(message.timestamp).toLocaleString('ko-KR')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>
                        <i className="fas fa-user mr-1"></i>
                        {message.name}
                      </span>
                      <span>
                        <i className="fas fa-envelope mr-1"></i>
                        {message.email}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 whitespace-pre-wrap">
                        {message.message}
                      </p>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => window.open(`mailto:${message.email}?subject=Re: ${message.subject}`)}
                      >
                        <i className="fas fa-reply mr-1"></i>
                        답장
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}