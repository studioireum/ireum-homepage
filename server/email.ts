import nodemailer from 'nodemailer';

interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail(contactData: ContactMessage): Promise<boolean> {
  try {
    // Gmail SMTP 설정
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'your-email@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD || 'your-app-password'
      }
    });

    // 이메일 옵션 설정
    const mailOptions = {
      from: `"STUDIO IREUM 웹사이트" <${process.env.GMAIL_USER}>`,
      to: 'whr0216@naver.com',
      subject: `[웹사이트 문의] ${contactData.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
            STUDIO IREUM 웹사이트 문의
          </h2>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>보낸 사람:</strong> ${contactData.name}</p>
            <p><strong>이메일:</strong> ${contactData.email}</p>
            <p><strong>제목:</strong> ${contactData.subject}</p>
            <p><strong>접수 시간:</strong> ${new Date().toLocaleString('ko-KR')}</p>
          </div>
          
          <div style="background-color: white; padding: 20px; border: 1px solid #e9ecef; border-radius: 8px;">
            <h3 style="color: #495057; margin-top: 0;">메시지 내용:</h3>
            <p style="line-height: 1.6; color: #333;">${contactData.message.replace(/\n/g, '<br>')}</p>
          </div>
          
          <div style="margin-top: 20px; padding: 15px; background-color: #e3f2fd; border-radius: 8px;">
            <p style="margin: 0; color: #1976d2; font-size: 14px;">
              이 메시지는 STUDIO IREUM 웹사이트 (${process.env.REPLIT_DEV_DOMAIN || 'localhost'})에서 자동으로 발송되었습니다.
            </p>
          </div>
        </div>
      `
    };

    // 이메일 전송
    await transporter.sendMail(mailOptions);
    console.log(`이메일 전송 성공: ${contactData.name} (${contactData.email})`);
    return true;
    
  } catch (error) {
    console.error('이메일 전송 실패:', error);
    return false;
  }
}