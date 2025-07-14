import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import gatuImage1 from "@assets/1729509891538-15_1750290785636.jpg";
import gatuImage2 from "@assets/1729509891538-0_1750290785637.jpg";
import gatuImage3 from "@assets/1729509891538-1_1750290785638.jpg";
import gatuImage4 from "@assets/1729509891538-5_1750290785638.jpg";
import gatuImage5 from "@assets/1729509891538-6_1750290785639.jpg";
import gatuImage6 from "@assets/1729509891538-8_1750290785639.jpg";
import gatuImage7 from "@assets/1729509891538-9_1750290785640.jpg";
import gatuImage8 from "@assets/1729509891538-13_1750290785640.jpg";
import gatuImage9 from "@assets/1729509891538-14_1750290785641.jpg";
import gatuImageNew from "@assets/image_1752480966459.png";

// ND 직원식당 이미지들
import ndImage1 from "@assets/songgagyeonggihoeg_55459_Eye-level_diagonal_interior_view_of__7dd72bab-0f9b-4bed-8170-cc5997beb452_3_1750291977950.png";
import ndImage2 from "@assets/songgagyeonggihoeg_55459_Front-facing_wide-angle_interior_vie_a5de889e-9a30-4da9-be27-dbfe1680d563_0_1750291977950.png";
import ndImage3 from "@assets/songgagyeonggihoeg_55459_Front-facing_wide-angle_interior_vie_a5de889e-9a30-4da9-be27-dbfe1680d563_0 (1)_1750291977951.png";
import ndImage4 from "@assets/songgagyeonggihoeg_55459_Front-facing_wide-angle_interior_vie_a5de889e-9a30-4da9-be27-dbfe1680d563_1_1750291977951.png";
import ndImage5 from "@assets/songgagyeonggihoeg_55459_Front-facing_wide-angle_interior_vie_a5de889e-9a30-4da9-be27-dbfe1680d563_2_1750291977952.png";
import ndImage6 from "@assets/songgagyeonggihoeg_55459_Front-facing_wide-angle_interior_vie_a5de889e-9a30-4da9-be27-dbfe1680d563_3_1750291977952.png";
import ndImage7 from "@assets/songgagyeonggihoeg_55459_Interior_material_sample_board_for_c_3117597c-6cbc-4111-9071-8bfb02eb2b7c_0_1750291977952.png";
import ndImage8 from "@assets/songgagyeonggihoeg_55459_Interior_material_sample_board_for_c_3117597c-6cbc-4111-9071-8bfb02eb2b7c_1_1750291977953.png";
import ndImage9 from "@assets/songgagyeonggihoeg_55459_Interior_material_sample_board_for_c_3117597c-6cbc-4111-9071-8bfb02eb2b7c_2_1750291977953.png";
import ndImage10 from "@assets/songgagyeonggihoeg_55459_Wall-fixed_bench_seating_with_compac_34555dbb-4a05-42cc-a3f1-4b99f8451ab5_3_1750291977953.png";
import ndImage11 from "@assets/songgagyeonggihoeg_55459_Wall-fixed_bench_seating_with_compac_41d9114b-1b2c-4729-98b7-e93de82446e8_2_1750291977954.png";
import ndImage12 from "@assets/songgagyeonggihoeg_55459_Single-person_dining_seats_in_an_und_77d2f878-95b8-47ed-a0e8-a8172fe40767_0_1750291977954.png";

// 신세계 직원식당 내 카페 이미지들
import cafeImage1 from "@assets/신세계8층커피숍시안 (2)_1752480333537.png";
import cafeImage2 from "@assets/songgagyeonggihoeg_55459_Install_a_horizontal_fascia_structure__c6ab4aed-1986-4f1d-aec4-bc6c52276d98_1752480333537.png";
import cafeImage3 from "@assets/midjourney-editor-1747063667948_1752480333538.png";
import cafeImage4 from "@assets/midjourney-editor-1747063363773_1752480333538.png";
import cafeImage5 from "@assets/bf4cd1c28b622fafd21ff0777ea8d3203e9572db2d81f664c8e92707d02bc93f_1752480333539.jpg";
import cafeImage6 from "@assets/songgagyeonggihoeg_55459_Biophilic_interior_made_on_ivory_shelv_c3071602-5e85-4f2c-817d-4020e6283f15_1752480333539.png";
import cafeImage7 from "@assets/songgagyeonggihoeg_55459_A_large_lush_2m_tall_benjamin_tree_i_c76fb449-34c9-4626-9c82-dfb3da5e2f98_0_1752480333540.png";
import cafeImage8 from "@assets/songgagyeonggihoeg_55459_An_interior_3D_rendering_based_on_an_a_140da3a5-4591-4386-b188-7a9549177585_1752480333541.png";
import cafeImage9 from "@assets/songgagyeonggihoeg_55459_An_interior_3D_rendering_based_on_an_a_b7e94d7b-9c0f-4647-95d4-80ffa0d83234_1752480333541.png";
import cafeImage10 from "@assets/신세계8층커피숍시안 (1)_1752480333542.png";
import cafeImage11 from "@assets/신세계8층커피숍시안 (3)_1752480333542.png";

// 인천대 학생식당 이미지들
import incheonImage1 from "@assets/15_1752481162966.png";
import incheonImage2 from "@assets/11_1752481162967.png";
import incheonImage3 from "@assets/13_1752481162967.png";
import incheonImage4 from "@assets/14-2_1752481162968.png";
import incheonImage5 from "@assets/06_1752481177095.png";
import incheonImage6 from "@assets/07_1752481177096.png";
import incheonImage7 from "@assets/10_1752481177096.png";
import incheonImage8 from "@assets/01_1752481185683.png";
import incheonImage9 from "@assets/02_1752481185684.png";
import incheonImage10 from "@assets/03_1752481185685.png";
import incheonImage11 from "@assets/04_1752481185685.png";

// 농수산물공사 쿠킹스튜디오 이미지들
import cookingImage1 from "@assets/★20210609_204414_1752490065022.jpg";
import cookingImage2 from "@assets/★20210607_151419_1752490065022.jpg";
import cookingImage3 from "@assets/★20210609_153844_1752490065022.jpg";
import cookingImage4 from "@assets/★20210609_155305_1752490065023.jpg";
import cookingImage5 from "@assets/★20210609_155751_1752490065023.jpg";
import cookingImage6 from "@assets/★20210609_160320_1752490065024.jpg";
import cookingImage7 from "@assets/★20210609_160929_1752490065024.jpg";
import cookingImage8 from "@assets/★20210609_161322_1752490065025.jpg";
import cookingImage9 from "@assets/★20210609_161354_1752490065025.jpg";
import cookingImage10 from "@assets/★20210609_161358_1752490065025.jpg";
import cookingImage11 from "@assets/★20210609_161828_1752490065026.jpg";
import cookingImage12 from "@assets/★20210609_162111_1752490065026.jpg";

// 인삼하우스 전시관 이미지들
import ginsengImage1 from "@assets/KakaoTalk_20250714_213504117_1752496564008.jpg";
import ginsengImage2 from "@assets/20210801_095637_1752496564009.jpg";
import ginsengImage3 from "@assets/20210801_085819_1752496879293.jpg";
import ginsengImage4 from "@assets/20210801_100109_1752496879294.jpg";
import ginsengImage5 from "@assets/20210801_100510_1752496879294.jpg";
import ginsengImage6 from "@assets/20210801_100821_1752496879295.jpg";
import ginsengImage7 from "@assets/20210801_101544_1752496879295.jpg";
import ginsengImage8 from "@assets/20210801_165830_1752496879296.jpg";
import ginsengImage9 from "@assets/20210801_170647_1752496879296.jpg";
import ginsengImage10 from "@assets/20210801_170830_1752496879296.jpg";
import ginsengImage11 from "@assets/20210801_174256-01_1752496879297.jpeg";
import ginsengImage12 from "@assets/1626910802372_1752497142193.jpg";
import ginsengImage13 from "@assets/IMG_1690_1752497148577.jpg";
import ginsengImage14 from "@assets/KakaoTalk_20210811_105742729_05_1752497158369.jpg";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  techColors: string[];
  detailImages?: string[];
  fullDescription?: string;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "가츠중독 - 돈카츠 프랜차이즈 1호점",
      description:
        "강동구에 위치한 돈카츠 프랜차이즈 1호점으로, 대기업 출신 창업자의 미니멀하고 내추럴한 공간 콘셉트를 구현했습니다. 조명의 색온도와 광원 설계, IoT/ICT 기반 신기술 조명기구 선정, 재료의 패턴과 컬러 매칭, 최적의 레이아웃 설계를 통해 브랜드 아이덴티티와 고객 경험을 조화시킨 공간을 완성했습니다.",
      image: gatuImageNew,
      technologies: ["조명 설계", "IoT/ICT 기술", "미니멀 디자인"],
      techColors: [
        "bg-amber-100 text-amber-700",
        "bg-blue-100 text-blue-700",
        "bg-green-100 text-green-700",
      ],
      detailImages: [
        gatuImage1,
        gatuImage2,
        gatuImage3,
        gatuImage4,
        gatuImage5,
        gatuImage6,
        gatuImage7,
        gatuImage8,
        gatuImage9
      ],
      fullDescription: "강동구에 위치한 돈카츠 프랜차이즈 1호점 프로젝트입니다. 대기업에서 창업한 고객의 요구사항인 미니멀하고 내추럴한 분위기를 최대한 수용하여 공간을 디자인했습니다.\n\n주요 작업 내용:\n• 조명의 색온도와 광원 설계로 따뜻하고 자연스러운 분위기 연출\n• IoT/ICT 서비스가 가능한 신기술 조명기구 선정 및 적용\n• 재료의 패턴과 컬러, 수종 리딩을 통한 자연스러운 소재 매칭\n• 효율적인 동선을 고려한 레이아웃 설계\n\n아쉬웠던 점은 고객이 미리 제작한 로고와 간판 디자인이 전체 디자인 아이덴티티에 제약을 가해 더 유니크하고 차별화된 디자인을 구현하기 어려웠다는 점입니다.",
    },
    {
      title: "직원식당 'ND' 리뉴얼",
      description:
        "명동 대기업 사옥 내 200평 규모 직원식당 리뉴얼 프로젝트로, 하루 1,500식을 소화하는 대규모 복지시설의 힐링‧웰니스 경험을 위한 브랜드 키컬러와 가변형 조닝을 적용한 통합 공간 디자인입니다.",
      image: ndImage2,
      technologies: ["조명 설계 & 색온도 컨트롤", "IoT / 스마트 다이닝", "브랜드 경험 디자인"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-green-100 text-green-700",
        "bg-purple-100 text-purple-700",
      ],
      detailImages: [
        ndImage1,
        ndImage2,
        ndImage3,
        ndImage4,
        ndImage5,
        ndImage6,
        ndImage7,
        ndImage8,
        ndImage9,
        ndImage10,
        ndImage11,
        ndImage12
      ],
      fullDescription: "명동에 위치한 대기업 사옥 내 직원식당 'ND' 리뉴얼 프로젝트입니다. 총 200평(약 660 ㎡)의 공간에서 하루 최대 1,500식을 소화해야 하는 대규모 복지 시설로, 브랜드의 키컬러와 따뜻한 정서를 담아 힐링‧웰니스 경험을 제공하는 것을 핵심 목표로 삼았습니다.\n\n주요 작업 내용:\n• 브랜드 키컬러(제이드 그린 & 웜 그레이)를 주조색으로 설정하고, 가구·텍스타일에 단계적 그라데이션 적용\n• 가변 색온도 조명(2700-5000 K Tunable White)과 간접광 조합으로 시간대별 '활력 ↔ 휴식' 분위기 전환\n• 순환형 뷔페 라인 + 스마트 키오스크 + 트레이 반환 로봇 도입으로 피크 타임 원활한 흐름 유지\n• 바이오필릭 요소: 실내 수직정원·아로마 테라피 존·천연 목재·저 VOC 도료로 오감 힐링 강화\n• 흡음 천장패널·소음 차단 벽체로 1,500명 규모의 잔향 및 소음 최소화\n• IoT 센서 기반 HVAC·조명 자동 제어, 에너지 모니터링 시스템으로 친환경·저비용 운영 실현\n\n아쉬웠던 점:\n기존 설비층 고가(높이) 한계로 대형 천창을 계획대로 설치하지 못해, 자연채광 대신 간접조명 비중을 높여야 했던 점이 가장 아쉬웠습니다.",
    },
    {
      title: "농수산물공사 쿠킹스튜디오",
      description:
        "음식업 소상공인을 위한 쿠킹클래스 공간으로, 민트와 화이트의 청량하고 깨끗한 컬러에 블랙 포인트로 강조한 깔끔하고 상큼한 공간입니다. 식음의 위생성과 MZ세대를 공략하는 청량함을 담아 시각적 하이라키에서 컬러를 최상위에 둔 가성비 높은 설계입니다.",
      image: cookingImage6,
      technologies: ["컬러 중심 설계", "위생적 디자인", "방송촬영 공간"],
      techColors: [
        "bg-emerald-100 text-emerald-700",
        "bg-gray-100 text-gray-700",
        "bg-purple-100 text-purple-700",
      ],
      detailImages: [
        cookingImage1,
        cookingImage2,
        cookingImage3,
        cookingImage4,
        cookingImage5,
        cookingImage6,
        cookingImage7,
        cookingImage8,
        cookingImage9,
        cookingImage10,
        cookingImage11,
        cookingImage12
      ],
      fullDescription: "농수산물공사 소상공인 지원을 위한 쿠킹스튜디오 프로젝트입니다. 음식업을 하는 소상공인 대상 쿠킹클래스를 열어 소상공인을 돕고자 하는 취지로 조성된 공간입니다.\n\n주요 작업 내용:\n• 컬러 전략: 민트와 화이트의 청량하고 깨끗한 컬러 조합으로 위생적 이미지 구축\n• 포인트 컬러: 블랙을 주요 강조색으로 활용하여 공간의 시각적 강약 조절\n• MZ세대 타겟팅: 농수산물공사의 청량함을 담아 젊은 세대에게 어필하는 감각적 공간 연출\n• 시각적 하이라키: 컬러를 최상위에 둔 설계로 예산 제약 하에서도 강한 임팩트 구현\n• 다목적 공간 구성: 쿠킹클래스 존 외에 브로드캐스팅 존을 별도 구획하여 유튜브 등 방송촬영 가능\n• 네트워킹 공간: 식음사업자들의 교류를 위한 웨이팅 및 휴식 공간 배려\n• 위생성 강조: 식음업 특성상 청결함과 위생성을 시각적으로 부각시키는 마감재와 색채 계획\n\n디자인 철학:\n제한된 예산 내에서 컬러를 핵심 디자인 요소로 활용하여 최대한의 시각적 효과를 창출했습니다. 소상공인 지원이라는 공간의 목적성과 농수산물공사의 브랜드 가치를 조화시킨 실용적이면서도 감각적인 공간을 완성했습니다.",
    },
    {
      title: "신세계 직원식당 내 카페",
      description:
        "신세계백화점 영등포점 지하 1층 직원식당 내 카페 리모델링 프로젝트로, 직원 복지 개선과 감성적 휴식 공간 제공을 위한 바이오필릭 디자인과 미드센추리 모던 스타일을 조화시킨 복지 공간입니다.",
      image: cafeImage1,
      technologies: ["바이오필릭 디자인", "미드센추리 모던", "복지 공간 설계"],
      techColors: [
        "bg-green-100 text-green-700",
        "bg-amber-100 text-amber-700",
        "bg-blue-100 text-blue-700",
      ],
      detailImages: [
        cafeImage1,
        cafeImage2,
        cafeImage3,
        cafeImage4,
        cafeImage5,
        cafeImage6,
        cafeImage7,
        cafeImage8,
        cafeImage9,
        cafeImage10,
        cafeImage11
      ],
      fullDescription: "신세계백화점 영등포점 지하 1층 직원식당 내 카페 리모델링 프로젝트입니다. '한 잔의 커피가 공간을 완성하도록 설계'한다는 미션으로 직원 복지 개선과 감성적 휴식 공간을 제공하는 것이 핵심 목표였습니다.\n\n주요 작업 내용:\n• 바이오필릭 디자인: 실내 수직정원, 그린월, 대형 벤자민 트리 등 자연 요소 적극 도입\n• 미드센추리 모던 스타일: 따뜻한 우드톤과 복고적 편안함으로 힐링 분위기 연출\n• 동선 최적화: 배식과 퇴식을 고려한 효율적인 픽업/리턴존 설계\n• 조명 디자인: 간접조명과 펜던트 조명으로 시각적 리듬 강조, 아치형 니치 조명으로 포인트 연출\n• 감성 복지 공간: '잠깐 내가 왕이 되는 시간'이라는 컨셉으로 직원들의 심리적 안정감과 만족도 향상\n• 브랜드 연계: 신세계 브랜드 가치와 연결되는 감성 플랫폼 역할\n\n디자인 철학:\n'사용자의 움직임이 곧 공간의 디자인'이라는 철학으로 최종 사용자인 직원들의 동선과 감각을 중심으로 한 공간 주도형 설계를 적용했습니다. 단순한 카페가 아닌 직원 복지의 얼굴이 되는 공간으로 기획했습니다.",
    },
    {
      title: "인천대학교 학생식당",
      description:
        "인천대 기숙사 내 학생식당으로 '슬세권 식당'을 심플하게 구현했습니다. 가정과 같은 아늑한 분위기를 연출하기 위한 펜던트 조명과 전구색 색온도, 우드 스킴으로 내추럴한 정서를 연출하고, 네온사인 포인트로 젊은 감각을 더한 가성비 높은 공간입니다.",
      image: incheonImage3,
      technologies: ["조명 설계", "우드 스킴", "가성비 디자인"],
      techColors: [
        "bg-amber-100 text-amber-700",
        "bg-green-100 text-green-700",
        "bg-blue-100 text-blue-700",
      ],
      detailImages: [
        incheonImage1,
        incheonImage2,
        incheonImage3,
        incheonImage4,
        incheonImage5,
        incheonImage6,
        incheonImage7,
        incheonImage8,
        incheonImage9,
        incheonImage10,
        incheonImage11
      ],
      fullDescription: "인천대학교 기숙사 내 학생식당 리모델링 프로젝트입니다. 학생들이 편하게 찾는 '슬세권 식당'을 심플하고 아늑하게 구현하는 것이 주요 목표였습니다.\n\n주요 작업 내용:\n• 가족적 분위기: 가정과 같은 아늑한 식당 분위기 연출을 위한 공간 구성\n• 조명 계획: 펜던트 조명과 전구색 색온도로 따뜻하고 편안한 분위기 조성\n• 우드 스킴: 내추럴한 정서 연출을 위한 원목 소재 적극 활용\n• 색채 계획: 큰 공간을 아늑하게 구현할 수 있는 효과적인 색채 조합\n• 젊은 감각: 네온사인을 포인트로 활용한 MZ세대 친화적 요소 도입\n• 가성비 설계: 제한된 예산 내에서 최대 효과를 낼 수 있는 효율적 설계\n• 동선 최적화: 학생들의 식사 패턴을 고려한 배치와 좌석 구성\n\n디자인 철학:\n학생들에게 '집 같은 편안함'을 제공하면서도 젊고 트렌디한 감각을 잃지 않는 균형잡힌 공간을 목표로 했습니다. 제한된 예산으로도 충분히 매력적인 공간을 만들 수 있다는 것을 보여주는 가성비 인테리어의 모범 사례입니다.",
    },
    {
      title: "인삼하우스 전시관",
      description:
        "고속도로 금산휴게소 하행선에 위치한 전시관으로, 죽은 공간이었던 상품 판매장을 금산 인삼의 대표성을 드러내는 상징적 공간으로 탈바꿈시켰습니다. 거꾸로 매달린 거대한 나무 조형물로 인삼의 존재와 가치, 강렬함을 표현한 국내 최초 설계의도구현(감리) 계약 성공 프로젝트입니다.",
      image: ginsengImage3,
      technologies: ["건축+인테리어+스타일링", "설계의도구현(감리)", "공간 브랜딩"],
      techColors: [
        "bg-amber-100 text-amber-700",
        "bg-green-100 text-green-700",
        "bg-blue-100 text-blue-700",
      ],
      detailImages: [
        ginsengImage1,
        ginsengImage2,
        ginsengImage3,
        ginsengImage4,
        ginsengImage5,
        ginsengImage6,
        ginsengImage7,
        ginsengImage8,
        ginsengImage9,
        ginsengImage10,
        ginsengImage11,
        ginsengImage12,
        ginsengImage13,
        ginsengImage14
      ],
      fullDescription: "고속도로 금산휴게소 하행선에 위치한 인삼하우스 전시관 프로젝트입니다. 기존에 상품을 판매하던 장소였으나 금산의 인삼 대표성을 드러내지 못하는 죽은 공간이었습니다.\n\n클라이언트 요구사항:\n• 금산을 대표하는 인삼을 소개하는 첫 인상이 되는 공간\n• 밖에서 봤을 때 들어가고 싶게 만드는 매력적인 외관\n• 인삼의 가치와 중요성을 체감할 수 있는 공간\n\n핵심 디자인 솔루션:\n• 인삼을 상징하는 커다란 나무 조형물을 거꾸로 매달아 인삼 뿌리의 형상 구현\n• 인삼의 존재감, 가치, 강렬함을 시각적으로 표현하는 상징적 설치물\n• 방문객의 호기심을 자극하는 독특하고 인상적인 공간 연출\n\n프로젝트 특징:\n• 건축+인테리어+스타일링+설계의도구현(감리) 전 과정 통합 진행\n• 설계의도구현(감리): 인테리어 분야에서 가져올 수 있는 감리 형태로 국내 최초 계약 성공\n• 상징적 의미: 인테리어 감리 영역 개척의 선구적 프로젝트\n\n디자인 철학:\n공간이 단순한 전시관이 아닌 '금산 인삼의 얼굴'이 되도록 브랜딩 관점에서 접근했습니다. 거꾸로 매달린 나무라는 파격적인 아이디어로 방문객들에게 강한 인상을 남기고, 금산 인삼에 대한 호기심과 관심을 불러일으키는 것이 핵심 목표였습니다.",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white relative overflow-hidden">
      {/* Animated 3D Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-0 w-20 h-20 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full"
          animate={{
            x: [0, 100, 0],
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-0 w-14 h-14 glass-morphism rounded-lg"
          animate={{
            x: [0, -80, 0],
            rotateY: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-display text-3d">
            <span className="text-gray-800">프로젝트</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-korean">
            <span className="font-semibold text-gray-800">AI 기술과 Space Branding</span>을 결합한 혁신적인 <span className="gradient-text">프로젝트들</span>을 소개합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover-lift card-3d"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-korean">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 font-korean">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-sm ${project.techColors[techIndex]}`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    onClick={() => setSelectedProject(project)}
                    className="text-primary hover:text-blue-700 transition-colors flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fas fa-images mr-2"></i>
                    상세보기
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#"
            className="inline-flex items-center px-8 py-4 bg-primary hover:bg-blue-700 text-white rounded-full font-semibold transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            전체 프로젝트 보기
            <i className="fas fa-arrow-right ml-2"></i>
          </motion.a>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center rounded-t-2xl">
              <h3 className="text-2xl font-bold text-gray-900">
                {selectedProject.title}
              </h3>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Main Image */}
              <div className="mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>

              {/* Project Details */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">프로젝트 상세 설명</h4>
                <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                  {selectedProject.fullDescription || selectedProject.description}
                </div>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">사용 기술 및 전문 분야</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={tech}
                      className={`px-4 py-2 rounded-full text-sm ${selectedProject.techColors[index]}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Additional Images Gallery */}
              {selectedProject.detailImages && selectedProject.detailImages.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3">프로젝트 갤러리</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedProject.detailImages.map((image, index) => (
                      <motion.img
                        key={index}
                        src={image}
                        alt={`${selectedProject.title} - 이미지 ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
