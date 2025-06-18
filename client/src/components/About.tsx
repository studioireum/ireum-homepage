import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Studio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            공간에 새로운 가치와 의미를 부여하는 Space Branding 전문 스튜디오입니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600"
              alt="원혜령 프로필"
              className="w-64 h-64 rounded-full mx-auto lg:mx-0 shadow-2xl object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">원혜령의 여정</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                건축을 전공하고 대학원에서는 공간디자인(인테리어)을 전공했습니다. 
                공간,정림에서 건축 관련 실무를 쌓고, 삼성과 신세계에서 인테리어 PM으로 
                다양한 프로젝트를 성공적으로 완수했습니다.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                신세계 퇴직 후, 건축+인테리어+브랜딩을 결합한 "Space Branding"이라는 
                새로운 패러다임으로 공간을 기획하고 만들어 공간에 의미와 가치를 부여하는 
                공간문화 창조 작업을 하고 있습니다.
              </p>
            </div>

            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-center p-6 bg-gray-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <div className="text-gray-600">년 경험</div>
              </motion.div>
              <motion.div
                className="text-center p-6 bg-gray-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-gray-600">공간 프로젝트</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
