import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useInView } from "framer-motion";
import logo from '.././assets/logo.png';

interface NavbarInterface {
  scrollToContact: () => void; 
  scrollToPlans: () => void;
}

function Navbar({ scrollToContact, scrollToPlans }: NavbarInterface) {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, {});

  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', onClick: () => setIsOpen(false) },
    { label: 'About', onClick: () => { navigate("/about"); setIsOpen(false); } },
    { label: 'Plans', onClick: () => { scrollToPlans(); setIsOpen(false); } },
    { label: 'Contact', onClick: () => { scrollToContact(); setIsOpen(false); } },
    { label: 'Portfolio', onClick: () => {navigate("/portfolio"); setIsOpen(false) }}
  ];

  return (
    <motion.div
  ref={ref}
  initial={{ opacity: 0, y: -50 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
  className="relative flex items-center w-screen p-5"
>
  <img src={logo} alt="Logo" className="w-20 ml-5" />
  <p className="ml-5 text-2xl text-white">Social runners</p>

  {/* Desktop menu */}
  <div className="hidden md:flex justify-between px-4 ml-auto mr-10 space-x-4 text-white">
    {menuItems.map(({ label, onClick }) => (
      <p
        key={label}
        onClick={onClick}
        className="cursor-pointer hover:text-white transition-colors duration-200"
        style={{ transition: 'text-shadow 0.3s ease' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.textShadow = '0 0 8px rgba(255,255,255,0.8)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.textShadow = 'none';
        }}
      >
        {label}
      </p>
    ))}
  </div>

  {/* Hamburger icon */}
  <div 
    className="ml-auto mr-5 cursor-pointer block md:hidden"
    onClick={() => setIsOpen(!isOpen)}
  >
    <svg width="25" height="25" fill="white" viewBox="0 0 24 24">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </div>

  {/* Mobile menu */}
  {isOpen && (
    <div className="absolute top-full left-0 w-full flex flex-col  items-center  space-y-3 block md:hidden z-50">
      
      <div className="ml-auto bg-black/70 backdrop-blur-md p-6 rounded-2xl shadow-xl flex flex-col space-y-4">
  {menuItems.map(({ label, onClick }) => (
    <p
      key={label}
      onClick={onClick}
      className="cursor-pointer text-white text-lg hover:text-purple-400 transition-colors"
    >
      {label}
    </p>
  ))}
</div>
    </div>
  )}
</motion.div>
  );
}

export default Navbar;