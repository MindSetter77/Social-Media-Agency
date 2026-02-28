import React from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";

interface CardProps {
  icon: IconType;
  titleLines: string[];
  description: string;
  delay?: number;
}

const WhyUsCard: React.FC<CardProps> = ({ icon: Icon, titleLines, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="relative group h-full"
    >
      {/* Animated Gradient Border Layer */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-[2rem] opacity-20 group-hover:opacity-100 blur transition duration-500 group-hover:duration-200" />

      {/* Main Card Content */}
      <div className="relative h-full bg-[#1a1a1d] border border-white/5 rounded-[1.9rem] p-8 flex flex-col items-center text-center shadow-xl overflow-hidden">

        {/* Subtle background mesh/glow */}
        <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-[#1a1a1d] to-[#1a1a1d] opacity-50 pointer-events-none" />

        <div className="mb-6 relative z-10 w-20 h-20 flex items-center justify-center rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300">
          <Icon
            size={36}
            className="text-gray-300 group-hover:text-white transition-colors"
          />
          {/* Icon Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-blue-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="space-y-1 mb-4 z-10 min-h-[3.5rem] flex flex-col justify-center">
          {titleLines.map((line, idx) => (
            <h3 key={idx} className="text-xl font-bold text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
              {line}
            </h3>
          ))}
        </div>

        <p className="text-gray-400 text-sm leading-relaxed z-10">
          {description}
        </p>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
};

export default WhyUsCard;