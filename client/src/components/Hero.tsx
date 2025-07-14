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

      {/* 3D Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Geometric Shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-20 h-20 glass-morphism rounded-lg float-3d"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 180],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        <motion.div
          className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full pulse-3d"
          style={{ transformStyle: "preserve-3d" }}
        />
        
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-24 h-24 glass-morphism rounded-full orbital-3d"
          style={{ transformStyle: "preserve-3d" }}
        />

        {/* Wireframe Cubes */}
        <motion.div
          className="absolute top-1/2 left-1/6"
          animate={{
            rotateX: [0, 360],
            rotateZ: [0, 180],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="w-12 h-12 border-2 border-white/30 transform rotate-45 float-3d" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-1/6"
          animate={{
            rotateY: [0, -360],
            rotateX: [0, 180],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="w-16 h-16 border border-orange-400/40 transform rotate-12 pulse-3d" />
        </motion.div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/60 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Gradient Orbs with 3D effect */}
        <motion.div
          className="absolute top-1/5 right-1/3 w-32 h-32 bg-gradient-to-br from-cyan-400/40 to-blue-600/40 rounded-full filter blur-sm"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-1/5 left-1/5 w-24 h-24 bg-gradient-to-br from-purple-400/40 to-pink-600/40 rounded-full filter blur-sm"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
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
            <br />새로운 <span className="text-blue-400 font-bold text-2xl">공간문화</span>를 만들어갑니다.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              onClick={() => scrollToSection("projects")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover-lift hover-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              프로젝트 보기
            </motion.button>
            <motion.button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover-lift"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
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
          className="text-white hover:text-yellow-400 transition-colors duration-300"
          whileHover={{ scale: 1.2 }}
        >
          <i className="fas fa-chevron-down text-2xl"></i>
        </motion.button>
      </motion.div>
    </section>
  );
}
