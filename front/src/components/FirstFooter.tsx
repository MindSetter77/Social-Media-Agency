import React from 'react';
import logo from '.././assets/logo.png';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';

interface FooterInterface {
  scrollToContact: () => void;
}

function FirstFooter({ scrollToContact }: FooterInterface) {
  const navigate = useNavigate();

  const links = [
    { label: 'Home', action: () => navigate('/') },
    { label: 'About', action: () => navigate('/about') },
    { label: 'Contact', action: scrollToContact },
    { label: 'Portfolio', action: () => navigate('/portfolio') },
  ];

  return (
    <footer className="bg-[#0a0a0c] border-t border-white/5 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Menu Section */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-6">Menu</h3>
            <div className="flex flex-col space-y-3">
              {links.map((link) => (
                <button
                  key={link.label}
                  onClick={link.action}
                  className="text-gray-400 mr-auto hover:text-purple-400 transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Logo Section */}
          <div className="flex justify-center items-center py-6 md:py-0">
            <img
              src={logo}
              alt="Social Runners"
              className="w-32 h-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          {/* Contact Section */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <h3 className="text-xl font-bold text-white mb-6">Kontakt</h3>

            <div className="flex space-x-4 mb-6">
              <a
                href="https://www.instagram.com/socialrunnerspl"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors group"
              >
                <InstagramIcon className="text-gray-300 group-hover:text-pink-500 transition-colors" />
              </a>
              <a
                href="https://www.facebook.com/socialrunnerspl"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors group"
              >
                <FacebookIcon className="text-gray-300 group-hover:text-blue-500 transition-colors" />
              </a>
            </div>

            <div className="space-y-2 text-gray-400">
              <p>+48 502 466 888</p>
              <p>socialrunnerspl@gmail.com</p>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} Social Runners. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default FirstFooter
