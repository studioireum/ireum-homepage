import { motion } from "framer-motion";
import profileImage from "@assets/e70b205d-a715-42ca-b5fc-080086a402bd_1750287529847.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* 3D Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 right-20 w-16 h-16 glass-morphism rounded-xl"
          animate={{
            rotateX: [0, 180, 360],
            rotateY: [0, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-40 left-32 w-12 h-12 bg-gradient-to-br from-blue-400/30 to-purple-400/30 rounded-full"
          animate={{
            y: [0, -25, 0],
            scale: [1, 1.4, 1],
            rotateZ: [0, 180, 360],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/3 left-10 w-6 h-6 border border-blue-300/40 rounded-lg"
          animate={{
            rotateY: [0, 360],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <motion.h1 
                className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight font-poppins"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                안녕하세요,
                <br />
                <span className="text-gray-800">저는 원혜령</span>
                <br />
                입니다
              </motion.h1>
              
              <motion.p 
                className="text-lg text-gray-600 leading-relaxed max-w-lg font-korean"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <span className="font-semibold text-gray-800">(주)디자인다</span> 및 <span className="font-semibold text-gray-800">"STUDIO IREUM"</span> 대표로서
                <br />
                <span className="text-blue-600">건축+인테리어+브랜딩</span>을 융합한 스페이스 브랜딩 전문가입니다.
              </motion.p>

              <motion.div
                className="mt-8 p-6 bg-white rounded-lg max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4 font-korean">주요 경력</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>
                    <span className="font-semibold text-gray-800">• 학력:</span> 건축학과 전공, 공간디자인(인테리어) 대학원 졸업
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800">• 건축사무소:</span> 공간건축, 정림건축 근무
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800">• 대기업 PM:</span> 삼성물산, 신세계 인테리어 프로젝트 매니저
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800">• 현재:</span> (주)디자인다 & STUDIO IREUM 대표
                  </div>
                  <div>
                    <span className="font-semibold text-gray-800">• 전문분야:</span> 스페이스 브랜딩, AI 건축 컨설팅
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="flex gap-4 pt-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <motion.button
                  onClick={() => {
                    const element = document.getElementById("projects");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  프로젝트 보기
                </motion.button>
                <motion.button
                  onClick={() => {
                    const element = document.getElementById("contact");
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  연락하기
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="relative group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* 배경 장식 효과 */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-96 h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden shadow-2xl">
                <motion.img
                  src={profileImage}
                  alt="원혜령 프로필"
                  className="w-full h-full object-cover relative z-10"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* 프레임 장식 */}
                <div className="absolute inset-0 border-2 border-white/20 rounded-2xl z-20 pointer-events-none"></div>
                <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-blue-400 rounded-tl-lg z-30"></div>
                <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-purple-400 rounded-tr-lg z-30"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-purple-400 rounded-bl-lg z-30"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-blue-400 rounded-br-lg z-30"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
