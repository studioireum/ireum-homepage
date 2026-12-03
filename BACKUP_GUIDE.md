# 스튜디오 포트폴리오 백업 가이드

## 프로젝트 구조

### 주요 폴더
- `client/` - 프론트엔드 React 애플리케이션
- `server/` - 백엔드 Express 서버
- `shared/` - 공통 스키마 및 타입
- `attached_assets/` - 프로젝트 이미지 및 자산들

### 핵심 파일
- `package.json` - 프로젝트 의존성
- `replit.md` - 프로젝트 문서화
- `vite.config.ts` - 빌드 설정
- `tailwind.config.ts` - 스타일 설정

## GitHub 백업 방법

1. GitHub에서 새 Repository 생성
2. Replit Version Control 탭에서 GitHub 연동
3. 자동 동기화 확인

## 도메인 연결 단계

### 1. Replit 배포
- Deploy 버튼 클릭
- 배포 완료 후 주소 확인

### 2. 커스텀 도메인 설정
- Replit 배포 설정에서 "Custom domains" 
- ireum.kr 도메인 추가

### 3. DNS 설정 (도메인 구매처에서)
```
Type: CNAME
Name: www
Value: [Replit 제공 주소]

Type: A  
Name: @
Value: [Replit 제공 IP]
```

## 향후 수정 방법

1. **내용 수정**: `client/src/components/` 폴더 내 파일들
2. **이미지 교체**: `attached_assets/` 폴더
3. **연락처 변경**: `Contact.tsx` 파일
4. **프로젝트 추가**: `Portfolio.tsx` 파일

## 백업 주기
- 매주 GitHub 동기화 확인
- 주요 수정 후 즉시 백업
- 월 1회 전체 파일 다운로드

## 연락처
- 개발자 문의: Replit을 통한 협업 진행
- 긴급 수정: 이 가이드 참조하여 직접 수정 가능