import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import logo from '.././assets/logo.png';

interface NavbarInterface {
  scrollToContact: () => void;
  scrollToPlans: () => void;
}

function Navbar({ scrollToContact, scrollToPlans }: NavbarInterface) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for glassmorphism intensity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', onClick: () => { navigate("/"); setIsOpen(false); } },
    { label: 'About', onClick: () => { navigate("/about"); setIsOpen(false); } },
    { label: 'Plans', onClick: () => { scrollToPlans(); setIsOpen(false); } },
    { label: 'Contact', onClick: () => { scrollToContact(); setIsOpen(false); } },
    { label: 'Portfolio', onClick: () => { navigate("/portfolio"); setIsOpen(false) } }
  ];

  return (
    <motion.nav
  initial={{ y: -100 }}
  animate={{ y: 0 }}
  transition={{ duration: 0.5 }}
  className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
    scrolled
      ? "bg-[#0f0f12]/80 backdrop-blur-lg border-b border-white/5 py-3"
      : "bg-transparent border-b border-transparent py-5"
  }`}
>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo area */}
        <div
          className="flex items-center cursor-pointer group"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Social Runners" className="w-12 h-12 object-contain group-hover:scale-105 transition-transform duration-300" />
          <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 font-outfit tracking-tight">
            Social Runners
          </span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-8">
          {menuItems.map(({ label, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
            >
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}

          <button
            onClick={() => scrollToContact()}
            className="ml-4 px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-full hover:shadow-[0_0_15px_rgba(124,58,237,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Get Started
          </button>
        </div>

        {/* Hamburger icon */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-6 flex flex-col items-end gap-1.5">
            <span className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
            <span className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "opacity-0" : "w-4"}`} />
            <span className={`block h-0.5 bg-white transition-all duration-300 ${isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f0f12] border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {menuItems.map(({ label, onClick }) => (
                <button
                  key={label}
                  onClick={onClick}
                  className="text-left text-lg text-gray-300 hover:text-white transition-colors py-2 border-b border-white/5 last:border-0"
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => { scrollToContact(); setIsOpen(false); }}
                className="mt-4 w-full py-3 text-center font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;