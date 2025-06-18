import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  techColors: string[];
}

export default function Portfolio() {
  const projects: Project[] = [
    {
      title: "E-commerce 플랫폼",
      description:
        "React와 Node.js로 구축한 풀스택 전자상거래 웹사이트입니다. 사용자 친화적인 인터페이스와 결제 시스템을 구현했습니다.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      technologies: ["React", "Node.js", "MongoDB"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-green-100 text-green-700",
        "bg-yellow-100 text-yellow-700",
      ],
    },
    {
      title: "Task Management 앱",
      description:
        "팀 협업을 위한 태스크 관리 애플리케이션입니다. 드래그 앤 드롭 기능과 실시간 협업을 지원합니다.",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      technologies: ["Vue.js", "Express", "Socket.io"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-purple-100 text-purple-700",
        "bg-red-100 text-red-700",
      ],
    },
    {
      title: "날씨 예보 앱",
      description:
        "실시간 날씨 정보를 제공하는 PWA 앱입니다. 위치 기반 서비스와 푸시 알림을 지원합니다.",
      image:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      technologies: ["React Native", "PWA", "API"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-green-100 text-green-700",
        "bg-orange-100 text-orange-700",
      ],
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            포트폴리오
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            제가 작업한 주요 프로젝트들을 소개합니다.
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
                  <motion.a
                    href="#"
                    className="text-primary hover:text-blue-700 transition-colors flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fas fa-external-link-alt mr-2"></i>
                    Live Demo
                  </motion.a>
                  <motion.a
                    href="#"
                    className="text-gray-600 hover:text-gray-800 transition-colors flex items-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <i className="fab fa-github mr-2"></i>
                    GitHub
                  </motion.a>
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
            전체 포트폴리오 보기
            <i className="fas fa-arrow-right ml-2"></i>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
