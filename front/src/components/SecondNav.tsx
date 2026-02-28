import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function SecondNav() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", onClick: () => { navigate("/"); setIsOpen(false); } },
    { label: "About", onClick: () => { navigate("/about"); setIsOpen(false); } },
    { label: "Plans", onClick: () => { navigate("/", { state: { scrollTo: "plans" } }); setIsOpen(false); } },
    { label: "Contact", onClick: () => { navigate("/", { state: { scrollTo: "contact" } }); setIsOpen(false); } },
    { label: "Portfolio", onClick: () => { navigate("/portfolio"); setIsOpen(false); } }
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50
        ${scrolled
          ? "bg-[#0f0f12]/80 backdrop-blur-lg border-b border-white/5 py-3"
          : "bg-transparent py-5"
        }
      `}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <div
          className="flex items-center cursor-pointer group"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="Social Runners"
            className="w-10 h-10 object-contain transition-transform group-hover:scale-105"
          />
          <span className="ml-3 text-lg font-bold text-white tracking-tight">
            Social Runners
          </span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map(({ label, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors group"
            >
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Hamburger */}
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
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden bg-[#0f0f12] border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navItems.map(({ label, onClick }) => (
                <button
                  key={label}
                  onClick={onClick}
                  className="text-left text-lg text-gray-300 hover:text-white transition-colors py-2 border-b border-white/5 last:border-0"
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default SecondNav;
