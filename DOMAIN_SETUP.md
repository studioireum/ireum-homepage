# iruem.kr 도메인 연결 가이드

## 1. Replit 배포

1. **배포 실행**
   - Replit 우측 상단 "Deploy" 버튼 클릭
   - 배포 완료까지 대기 (약 2-5분)
   - 임시 URL (예: https://your-app.replit.app) 확인

## 2. 커스텀 도메인 설정

1. **Replit에서 도메인 추가**
   - 배포된 앱의 설정 페이지로 이동
   - "Custom domains" 또는 "도메인" 섹션 찾기
   - "Add domain" 클릭
   - `iruem.kr` 입력 후 추가

2. **DNS 설정값 확인**
   - Replit에서 제공하는 CNAME 또는 A 레코드 값 복사

## 3. 도메인 관리사이트에서 DNS 설정

### 가비아 DNS 설정 예시:
```
호스트명: @
레코드타입: A
값/위치: [Replit에서 제공하는 IP 주소]

호스트명: www
레코드타입: CNAME  
값/위치: [Replit에서 제공하는 도메인]
```

### 후이즈 DNS 설정 예시:
```
도메인: iruem.kr
타입: A
값: [Replit IP 주소]

도메인: www.iruem.kr
타입: CNAME
값: [Replit 도메인]
```

## 4. SSL 인증서

- Replit에서 자동으로 SSL 인증서 발급
- HTTPS 자동 적용 (24시간 이내)

## 5. 확인 방법

1. **DNS 전파 확인** (최대 24-48시간)
   - `https://iruem.kr` 접속 테스트
   - `https://www.iruem.kr` 접속 테스트

2. **기능 테스트**
   - 모든 페이지 정상 작동 확인
   - 챗봇 기능 확인
   - 관리자 페이지 접속 확인

## 6. 문제 해결

### DNS 전파가 안 될 때:
- 도메인 구매처 고객센터 문의
- DNS 설정값 재확인
- TTL 값을 300초로 변경

### SSL 인증서 문제:
- Replit 지원팀 문의
- 24시간 후 재확인

## 7. 완료 후 체크리스트

- [ ] iruem.kr 접속 가능
- [ ] www.iruem.kr 접속 가능  
- [ ] HTTPS 보안 연결 확인
- [ ] 모바일에서 접속 테스트
- [ ] 챗봇 정상 작동 확인
- [ ] 관리자 페이지 접속 확인