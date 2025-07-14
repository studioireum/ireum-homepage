interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// 메시지를 파일에 저장하는 함수
export async function saveMessageToFile(contactData: ContactMessage): Promise<boolean> {
  try {
    const fs = await import('fs');
    const path = await import('path');
    
    const timestamp = new Date().toISOString();
    const messageData = {
      ...contactData,
      timestamp,
      id: Date.now()
    };
    
    const logDir = path.join(process.cwd(), 'messages');
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
    
    const filename = `message_${Date.now()}.json`;
    const filepath = path.join(logDir, filename);
    
    fs.writeFileSync(filepath, JSON.stringify(messageData, null, 2));
    
    // 최신 메시지 목록도 업데이트
    const indexPath = path.join(logDir, 'index.json');
    let messages = [];
    
    if (fs.existsSync(indexPath)) {
      const indexContent = fs.readFileSync(indexPath, 'utf8');
      messages = JSON.parse(indexContent);
    }
    
    messages.unshift(messageData);
    // 최신 100개만 유지
    messages = messages.slice(0, 100);
    
    fs.writeFileSync(indexPath, JSON.stringify(messages, null, 2));
    
    console.log(`메시지가 파일에 저장됨: ${filepath}`);
    return true;
  } catch (error) {
    console.error('파일 저장 실패:', error);
    return false;
  }
}

// 카카오톡 알림 (Webhook 방식)
export async function sendKakaoNotification(contactData: ContactMessage): Promise<boolean> {
  try {
    // 실제 환경에서는 카카오톡 비즈니스 API나 Webhook을 사용
    // 지금은 콘솔에 특별한 형태로 출력하여 눈에 띄게 함
    
    console.log('\n🔔 ========== 새로운 문의 알림 ========== 🔔');
    console.log(`📧 ${contactData.name} (${contactData.email})`);
    console.log(`📋 제목: ${contactData.subject}`);
    console.log(`💬 메시지: ${contactData.message}`);
    console.log(`⏰ 시간: ${new Date().toLocaleString('ko-KR')}`);
    console.log('===============================================\n');
    
    return true;
  } catch (error) {
    console.error('알림 전송 실패:', error);
    return false;
  }
}

// 메시지 목록 조회 API용 함수
export async function getRecentMessages(): Promise<any[]> {
  try {
    const fs = await import('fs');
    const path = await import('path');
    
    const indexPath = path.join(process.cwd(), 'messages', 'index.json');
    
    if (!fs.existsSync(indexPath)) {
      return [];
    }
    
    const indexContent = fs.readFileSync(indexPath, 'utf8');
    return JSON.parse(indexContent);
  } catch (error) {
    console.error('메시지 조회 실패:', error);
    return [];
  }
}