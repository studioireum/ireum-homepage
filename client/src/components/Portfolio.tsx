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
      image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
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
      title: "스마트 공간 추천 시스템",
      description:
        "사용자의 행동 패턴과 선호도를 학습하여 개인 맞춤형 공간 레이아웃과 인테리어 요소를 추천하는 AI 시스템입니다.",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["AI/ML", "Data Analytics", "React"],
      techColors: [
        "bg-purple-100 text-purple-700",
        "bg-blue-100 text-blue-700",
        "bg-cyan-100 text-cyan-700",
      ],
    },
    {
      title: "AR 공간 시뮬레이션 앱",
      description:
        "증강현실 기술을 활용하여 실제 공간에서 가상의 인테리어와 가구 배치를 미리 체험할 수 있는 모바일 애플리케이션입니다.",
      image:
        "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["AR/VR", "Unity", "Mobile App"],
      techColors: [
        "bg-pink-100 text-pink-700",
        "bg-indigo-100 text-indigo-700",
        "bg-green-100 text-green-700",
      ],
    },
    {
      title: "신세계백화점 강남점 VIP 라운지",
      description:
        "럭셔리 브랜드의 정체성을 공간에 구현한 프리미엄 고객 전용 라운지로, 브랜드 가치와 고객 경험을 일치시키는 통합적 공간 브랜딩 프로젝트입니다.",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["럭셔리 브랜딩", "인테리어 디자인", "고객 경험"],
      techColors: [
        "bg-amber-100 text-amber-700",
        "bg-slate-100 text-slate-700", 
        "bg-rose-100 text-rose-700",
      ],
    },
    {
      title: "제주 문화예술공간 '바람'",
      description:
        "제주의 자연과 문화적 정체성을 현대적 감각으로 재해석한 복합문화공간으로, 지역성과 보편성이 조화된 공간 브랜딩을 구현했습니다.",
      image:
        "https://images.unsplash.com/photo-1544986581-efac024faf62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["문화공간 기획", "지역 브랜딩", "자연 친화적 디자인"],
      techColors: [
        "bg-green-100 text-green-700",
        "bg-blue-100 text-blue-700",
        "bg-orange-100 text-orange-700",
      ],
    },
    {
      title: "테헤란로 프리미엄 오피스 로비",
      description:
        "혁신과 신뢰를 상징하는 기업 브랜드 가치를 공간에 투영한 오피스 빌딩 로비 및 공용공간 브랜딩으로, 직원과 방문객에게 일관된 브랜드 경험을 제공합니다.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["기업 브랜딩", "오피스 디자인", "브랜드 경험"],
      techColors: [
        "bg-gray-100 text-gray-700",
        "bg-blue-100 text-blue-700",
        "bg-teal-100 text-teal-700",
      ],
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            프로젝트
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI 기술과 Space Branding을 결합한 혁신적인 프로젝트들을 소개합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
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
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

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
