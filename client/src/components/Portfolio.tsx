import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  techColors: string[];
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "럭셔리 부티크 호텔",
      description:
        "고급스러운 부티크 호텔의 공간 브랜딩 프로젝트입니다. 모던하면서도 따뜻한 느낌의 공간을 연출하여 브랜드 아이덴티티를 강화했습니다.",
      image:
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["Space Design", "Brand Identity", "Lighting"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-orange-100 text-orange-700",
        "bg-yellow-100 text-yellow-700",
      ],
    },
    {
      title: "카페 & 로스터리",
      description:
        "원두의 향과 커피 문화를 공간에 녹여낸 브랜딩 프로젝트입니다. 산업적 느낌과 자연스러운 소재를 조화롭게 배치했습니다.",
      image:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["Interior Design", "Branding", "Material"],
      techColors: [
        "bg-green-100 text-green-700",
        "bg-orange-100 text-orange-700",
        "bg-purple-100 text-purple-700",
      ],
    },
    {
      title: "문화복합공간",
      description:
        "전시, 공연, 커뮤니티가 함께하는 복합문화공간의 Space Branding입니다. 다양한 활동이 자연스럽게 어우러지는 공간을 구현했습니다.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400",
      technologies: ["Architecture", "Cultural Space", "Community"],
      techColors: [
        "bg-blue-100 text-blue-700",
        "bg-purple-100 text-purple-700",
        "bg-green-100 text-green-700",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Space Branding을 통해 완성된 공간들을 소개합니다.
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
            전체 프로젝트 보기
            <i className="fas fa-arrow-right ml-2"></i>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
