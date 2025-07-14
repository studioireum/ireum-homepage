import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Skill {
  name: string;
  percentage: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  iconColor: string;
  skills: Skill[];
}

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);

  const skillCategories: SkillCategory[] = [
    {
      title: "건축 & 설계",
      icon: "fas fa-building",
      iconColor: "text-gray-700",
      skills: [
        { name: "공간 설계", percentage: 95, color: "bg-gray-800" },
        { name: "건축 기획", percentage: 90, color: "bg-gray-800" },
        { name: "도면 작성", percentage: 88, color: "bg-gray-800" },
      ],
    },
    {
      title: "인테리어 & 디자인",
      icon: "fas fa-palette",
      iconColor: "text-gray-700",
      skills: [
        { name: "공간 디자인", percentage: 95, color: "bg-gray-800" },
        { name: "인테리어 PM", percentage: 92, color: "bg-gray-800" },
        { name: "컬러 & 소재", percentage: 90, color: "bg-gray-800" },
      ],
    },
    {
      title: "브랜딩 & 기획",
      icon: "fas fa-lightbulb",
      iconColor: "text-gray-700",
      skills: [
        { name: "브랜드 전략", percentage: 88, color: "bg-gray-800" },
        { name: "공간 브랜딩", percentage: 95, color: "bg-gray-800" },
        { name: "문화 기획", percentage: 85, color: "bg-gray-800" },
      ],
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const skillsSection = document.getElementById("services");
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Floating 3D Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-10 right-10 w-16 h-16 glass-morphism rounded-lg"
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 180],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-12 h-12 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-poppins">
            <span className="text-gray-800">서비스</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-korean">
            <span className="gradient-text">Space Branding</span>을 통해 공간에 새로운 <span className="font-semibold text-gray-800">가치를 창조</span>합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-white p-8 rounded-sm shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="w-16 h-16 bg-gray-100 rounded-sm flex items-center justify-center mx-auto mb-4 border border-gray-200"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <i className={`${category.icon} text-2xl ${category.iconColor}`}></i>
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">{skill.name}</span>
                      <span className="text-gray-600">{skill.percentage}%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`${skill.color} h-2 rounded-full`}
                        initial={{ width: 0 }}
                        animate={
                          isVisible ? { width: `${skill.percentage}%` } : { width: 0 }
                        }
                        transition={{ duration: 1.5, delay: skillIndex * 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
