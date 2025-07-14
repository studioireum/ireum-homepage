import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// 원혜령 대표에 대한 상세 정보
const CONTEXT_DATA = `
원혜령 대표 프로필:
- 이름: 원혜령 (Won Hye-ryung)
- 회사: (주)디자인다 (DEZAIN-DA Co., Ltd.) 대표
- 스튜디오: "스튜디오 이름" 대표
- 전문분야: 스페이스 브랜딩 (Space Branding) - 건축, 인테리어, 브랜딩의 융합

학력 및 경력:
- 건축학과 전공
- 공간디자인(인테리어) 대학원 졸업
- 건축사무소 경력: 공간, 정림건축
- 대기업 인테리어 PM 경력: 삼성, 신세계

전문성:
1. 공간 브랜딩 전문가
- 건축 + 인테리어 + 브랜딩의 통합적 접근
- 공간에 의미와 가치를 더하는 공간문화 창조
- 브랜드 아이덴티티를 공간으로 구현

2. AI 강사 및 컨설턴트
- AI 기술을 활용한 공간 디자인
- AI 도구 교육 및 컨설팅
- 건축/인테리어 분야 AI 적용 전문가

3. 공간 기획 컨설턴트
- 건축 인테리어 기획
- 공간 전략 수립
- 프로젝트 매니지먼트

주요 프로젝트:
1. 가츠중독 - 돈카츠 프랜차이즈 1호점
   - 강동구 위치, 미니멀 내추럴 컨셉
   - 조명 색온도 설계, IoT/ICT 기술 적용
   - 브랜드 아이덴티티와 고객 경험 조화

2. 직원식당 'ND' 리뉴얼
   - 명동 대기업 사옥, 200평 규모
   - 하루 1,500식 소화하는 대규모 복지시설
   - 힐링‧웰니스 경험을 위한 브랜드 키컬러 적용

3. 신세계 직원식당 내 카페
   - 신세계 본사 직원식당 내 카페 공간
   - 기업 브랜딩과 조화된 카페 디자인

4. 농수산물공사 쿠킹스튜디오
   - 소상공인 지원 목적의 쿠킹클래스 공간
   - 민트/화이트 컬러 중심의 위생적 디자인
   - MZ세대 타겟팅, 방송촬영 가능 공간

5. 인천대학교 학생식당
   - 기숙사 내 학생식당 리모델링
   - '슬세권 식당' 컨셉의 아늑한 공간
   - 가성비 높은 효율적 설계

6. 제주 문화예술공간 '바람'
   - 제주 자연과 문화 정체성 반영
   - 지역성과 보편성 조화

온라인 활동:
- 네이버 블로그: https://blog.naver.com/whr0216
- 인스타그램 회사계정: @dezainda
- 인스타그램 개인계정: @ayon0702
- 노션 홈페이지들: 디자인다, 개인 포트폴리오, AI 강사 활동

연락처:
- 이메일: whr0216@naver.com
- 전화: 02-2272-7077
- 주소: 서울 마포구 양화진길 41

디자인 철학:
- 공간에 스토리와 브랜드 가치를 담는 것
- 조명 설계와 색온도 컨트롤을 통한 분위기 연출
- IoT/ICT 기술을 활용한 스마트 공간 구현
- 가성비와 효율성을 고려한 실용적 디자인
- 사용자 경험과 브랜드 아이덴티티의 조화
`;

export async function getChatResponse(userMessage: string): Promise<string> {
  try {
    // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `당신은 원혜령 대표와 (주)디자인다, 스튜디오 이름에 대한 전문적인 정보를 제공하는 AI 어시스턴트입니다. 
          
다음 정보를 바탕으로 정확하고 친근하게 답변해주세요:
${CONTEXT_DATA}

답변 가이드라인:
1. 정중하고 전문적인 톤으로 답변
2. 구체적이고 정확한 정보 제공
3. 모르는 내용은 정직하게 "확인이 필요합니다"라고 안내
4. 프로젝트나 경력에 대해서는 위 정보를 기반으로 상세히 설명
5. 연락이나 상담이 필요한 경우 제공된 연락처 안내
6. 한국어로 자연스럽게 대화`,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    return response.choices[0].message.content || "죄송합니다. 응답을 생성할 수 없습니다.";
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("AI 응답 생성 중 오류가 발생했습니다.");
  }
}