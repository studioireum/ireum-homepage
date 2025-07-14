import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-lg"
          : "bg-white/90 backdrop-blur-md shadow-sm"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/">
            <motion.div
              className="cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="font-poppins text-xl font-bold text-primary flex items-center">
                <span className="font-normal">STUDIO</span>
                <span className="font-bold ml-1">IREUM</span>
              </div>
            </motion.div>
          </Link>

          <div className="hidden md:flex space-x-8">
            {[
              { name: "홈", id: "home", path: "/" },
              { name: "소개", id: "about", path: "/" },
              { name: "서비스", id: "services", path: "/" },
              { name: "프로젝트", id: "projects", path: "/" },
              { name: "연락처", id: "contact", path: "/" },
              { name: "관리자", id: "admin", path: "/admin", isAdmin: true, requireAuth: true },
            ].map((item) => (
              item.path === "/admin" ? (
                <Link key={item.id} href={item.path}>
                  <motion.button
                    className={`transition-colors duration-300 ${
                      location === "/admin" 
                        ? "text-primary font-semibold" 
                        : "text-gray-700 hover:text-primary"
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.button>
                </Link>
              ) : (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    if (location !== "/") {
                      window.location.href = "/";
                      setTimeout(() => scrollToSection(item.id), 100);
                    } else {
                      scrollToSection(item.id);
                    }
                  }}
                  className="text-gray-700 hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              )
            ))}
          </div>

          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary"
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-bars text-xl"></i>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`md:hidden bg-white border-t ${
          isMenuOpen ? "block" : "hidden"
        }`}
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: isMenuOpen ? 1 : 0,
          height: isMenuOpen ? "auto" : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-4 py-4 space-y-4">
          {[
            { name: "홈", id: "home", path: "/" },
            { name: "소개", id: "about", path: "/" },
            { name: "서비스", id: "services", path: "/" },
            { name: "프로젝트", id: "projects", path: "/" },
            { name: "연락처", id: "contact", path: "/" },
            { name: "관리자", id: "admin", path: "/admin", isAdmin: true, requireAuth: true },
          ].map((item) => (
            item.path === "/admin" ? (
              <Link key={item.id} href={item.path}>
                <motion.button
                  onClick={() => setIsMenuOpen(false)}
                  className={`block w-full text-left transition-colors duration-300 ${
                    location === "/admin" 
                      ? "text-primary font-semibold" 
                      : "text-gray-700 hover:text-primary"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              </Link>
            ) : (
              <motion.button
                key={item.id}
                onClick={() => {
                  if (location !== "/") {
                    window.location.href = "/";
                    setTimeout(() => scrollToSection(item.id), 100);
                  } else {
                    scrollToSection(item.id);
                  }
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-primary transition-colors duration-300"
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.button>
            )
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}