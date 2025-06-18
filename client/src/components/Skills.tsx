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
      iconColor: "text-blue-600",
      skills: [
        { name: "공간 설계", percentage: 95, color: "bg-blue-600" },
        { name: "건축 기획", percentage: 90, color: "bg-blue-600" },
        { name: "도면 작성", percentage: 88, color: "bg-blue-600" },
      ],
    },
    {
      title: "인테리어 & 디자인",
      icon: "fas fa-palette",
      iconColor: "text-green-600",
      skills: [
        { name: "공간 디자인", percentage: 95, color: "bg-green-600" },
        { name: "인테리어 PM", percentage: 92, color: "bg-green-600" },
        { name: "컬러 & 소재", percentage: 90, color: "bg-green-600" },
      ],
    },
    {
      title: "브랜딩 & 기획",
      icon: "fas fa-lightbulb",
      iconColor: "text-purple-600",
      skills: [
        { name: "브랜드 전략", percentage: 88, color: "bg-purple-600" },
        { name: "공간 브랜딩", percentage: 95, color: "bg-purple-600" },
        { name: "문화 기획", percentage: 85, color: "bg-purple-600" },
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
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            서비스
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Space Branding을 통해 공간에 새로운 가치를 창조합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className={`w-16 h-16 ${
                    category.title === "건축 & 설계"
                      ? "bg-blue-100"
                      : category.title === "인테리어 & 디자인"
                      ? "bg-green-100"
                      : "bg-purple-100"
                  } rounded-full flex items-center justify-center mx-auto mb-4`}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <i className={`${category.icon} text-3xl ${category.iconColor}`}></i>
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
