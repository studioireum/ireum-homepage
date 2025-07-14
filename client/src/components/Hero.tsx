import { motion } from "framer-motion";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 hero-bg"></div>

      {/* Minimal Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Simple Geometric Shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-16 h-16 border border-gray-200/30 rounded-sm"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        <motion.div
          className="absolute bottom-1/3 right-1/6 w-12 h-12 border border-gray-300/20 transform rotate-45"
          animate={{
            rotate: [45, 405],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Minimal Particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gray-400/40 rounded-full"
            style={{
              left: `${30 + i * 20}%`,
              top: `${40 + i * 15}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight font-display">
              <span className="text-white">Space Branding</span>
            </h1>
            <motion.div
              className="font-poppins text-3xl md:text-4xl text-white mx-auto flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="font-normal">STUDIO</span>
              <span className="font-bold ml-2">IREUM</span>
            </motion.div>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto font-korean"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="font-semibold">건축+인테리어+브랜딩</span>을 통해 공간에 의미와 가치를 부여하고,
            <br />새로운 <span className="font-bold text-xl">공간문화</span>를 만들어갑니다.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              onClick={() => scrollToSection("projects")}
              className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-sm font-medium text-lg transition-all duration-300 shadow-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              프로젝트 보기
            </motion.button>
            <motion.button
              onClick={() => scrollToSection("contact")}
              className="border border-white/50 text-white hover:border-white hover:bg-white/10 px-8 py-4 rounded-sm font-medium text-lg transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              연락하기
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <motion.button
          onClick={() => scrollToSection("about")}
          className="text-white hover:text-gray-300 transition-colors duration-300"
          whileHover={{ scale: 1.1 }}
        >
          <i className="fas fa-chevron-down text-2xl"></i>
        </motion.button>
      </motion.div>
    </section>
  );
}
