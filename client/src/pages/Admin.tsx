import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Lock, Eye, EyeOff } from "lucide-react";

interface Message {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export default function Admin() {
  const ADMIN_TOKEN_KEY = "adminToken";

  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(sessionStorage.getItem(ADMIN_TOKEN_KEY))
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loginPending, setLoginPending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  // 비밀번호는 서버(/api/admin/login)에서만 확인합니다.
  // 브라우저 코드에는 비밀번호를 넣지 않습니다.
  const getToken = () => sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loginPending) return;

    setLoginPending(true);
    setAuthError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && typeof data.token === "string") {
        sessionStorage.setItem(ADMIN_TOKEN_KEY, data.token);
        setPassword("");
        setIsAuthenticated(true);
      } else {
        setAuthError(data.error || "비밀번호가 올바르지 않습니다.");
      }
    } catch (error) {
      console.error("로그인 실패:", error);
      setAuthError("서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setLoginPending(false);
    }
  };

  const handleLogout = () => {
    const token = getToken();
    if (token) {
      fetch("/api/admin/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => undefined);
    }
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setIsAuthenticated(false);
    setPassword("");
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const response = await fetch("/api/messages", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (response.status === 401 || response.status === 503) {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
        setIsAuthenticated(false);
        setAuthError("세션이 만료되었습니다. 다시 로그인해 주세요.");
        return;
      }

      const data = await response.json();
      setMessages(data.messages || []);
    } catch (error) {
      console.error('메시지 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 저장된 토큰이 남아 있으면 서버에서 아직 유효한지 확인합니다.
    const token = getToken();
    if (!token) return;

    let cancelled = false;
    fetch("/api/admin/session", { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => {
        if (cancelled) return;
        if (!response.ok) {
          sessionStorage.removeItem(ADMIN_TOKEN_KEY);
          setIsAuthenticated(false);
          if (response.status === 401) {
            setAuthError("세션이 만료되었습니다. 다시 로그인해 주세요.");
          }
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchMessages();
    }
  }, [isAuthenticated]);

  const filteredMessages = messages.filter(message =>
    message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 인증되지 않은 경우 로그인 폼 표시
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-xl">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                관리자 로그인
              </CardTitle>
              <p className="text-gray-600 mt-2">
                관리자만 접근할 수 있는 메시지 관리 페이지입니다
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="관리자 비밀번호"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                
                {authError && (
                  <motion.div
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {authError}
                  </motion.div>
                )}
                
                <Button type="submit" className="w-full" disabled={loginPending}>
                  <Lock className="w-4 h-4 mr-2" />
                  {loginPending ? "확인 중..." : "로그인"}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>일반 방문자는 홈페이지를 자유롭게 이용하실 수 있습니다</p>
            <p>이 페이지는 관리자 전용입니다</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mb-8 flex justify-between items-start"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">관리자 페이지</h1>
            <p className="text-gray-600">수신된 문의 메시지를 관리하고 답변할 수 있습니다.</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-red-600 border-red-300 hover:bg-red-50"
          >
            <Lock className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">총 메시지</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{messages.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">오늘 접수</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {messages.filter(m => 
                  new Date(m.timestamp).toDateString() === new Date().toDateString()
                ).length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">이번 주</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {messages.filter(m => {
                  const messageDate = new Date(m.timestamp);
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return messageDate >= weekAgo;
                }).length}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Controls */}
        <motion.div
          className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex-1 max-w-md">
            <Input
              placeholder="메시지 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={fetchMessages} variant="outline">
              <i className="fas fa-refresh mr-2"></i>
              새로고침
            </Button>
            <Button
              onClick={() => {
                const csv = [
                  ['날짜', '이름', '이메일', '제목', '메시지'],
                  ...messages.map(m => [
                    formatDate(m.timestamp),
                    m.name,
                    m.email,
                    m.subject,
                    m.message.replace(/\n/g, ' ')
                  ])
                ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
                
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `messages_${new Date().toISOString().split('T')[0]}.csv`;
                link.click();
              }}
              variant="outline"
            >
              <i className="fas fa-download mr-2"></i>
              CSV 내보내기
            </Button>
          </div>
        </motion.div>

        {/* Messages List */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">
              <i className="fas fa-spinner fa-spin mr-2"></i>
              메시지를 불러오는 중...
            </div>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-inbox text-4xl text-gray-400 mb-4"></i>
            <p className="text-gray-500">
              {searchTerm ? '검색 결과가 없습니다.' : '접수된 메시지가 없습니다.'}
            </p>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Messages List */}
            <div className="space-y-4">
              {filteredMessages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                      selectedMessage?.id === message.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedMessage(message)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-lg text-gray-900 truncate">
                            {message.subject}
                          </CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {message.name}
                            </Badge>
                            <span className="text-sm text-gray-500 truncate">
                              {message.email}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                          {formatDate(message.timestamp)}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {message.message}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Message Detail */}
            <div className="lg:sticky lg:top-8">
              {selectedMessage ? (
                <Card className="h-fit">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-gray-900">
                          {selectedMessage.subject}
                        </CardTitle>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge>{selectedMessage.name}</Badge>
                          <span className="text-sm text-gray-600">
                            {selectedMessage.email}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {formatDate(selectedMessage.timestamp)}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">메시지 내용</h4>
                      <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {selectedMessage.message}
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={() => window.open(`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`)}
                        className="flex-1"
                      >
                        <i className="fas fa-reply mr-2"></i>
                        이메일 답장
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(selectedMessage.email);
                        }}
                      >
                        <i className="fas fa-copy mr-2"></i>
                        이메일 복사
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex items-center justify-center h-64">
                    <div className="text-center text-gray-500">
                      <i className="fas fa-envelope-open text-4xl mb-4"></i>
                      <p>메시지를 선택하여 자세히 보기</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}