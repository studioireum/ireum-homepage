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
            나에 대해서
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            열정적인 개발자로서 새로운 기술을 배우고 도전하는 것을 좋아합니다.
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
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600"
              alt="프로필 사진"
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
              <h3 className="text-2xl font-semibold text-gray-900">나의 여정</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                컴퓨터공학을 전공하며 웹 개발에 매력을 느꼈습니다. 사용자가
                직관적으로 사용할 수 있는 인터페이스를 만드는 것에 큰 보람을
                느끼며, 항상 최신 기술 트렌드를 따라가려 노력합니다.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                현재는 React와 Node.js를 주력으로 하는 풀스택 개발자로
                활동하고 있으며, 사용자 경험을 최우선으로 생각하는 개발 철학을
                가지고 있습니다.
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
                <div className="text-3xl font-bold text-primary mb-2">3+</div>
                <div className="text-gray-600">년 경험</div>
              </motion.div>
              <motion.div
                className="text-center p-6 bg-gray-50 rounded-xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-gray-600">완료 프로젝트</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
