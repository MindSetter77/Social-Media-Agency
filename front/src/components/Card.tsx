import React from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";

interface CardProps {
  icon?: IconType;
  imageSrc?: string;
  titleLines: string[];
  delay: number;
  backgroundColor?: string;
  textColor?: string;
}

const Card: React.FC<CardProps> = ({
  icon: Icon,
  imageSrc,
  titleLines,
  delay,
  backgroundColor = "white",
}) => {
  // Determine accent color based on prop
  // This maintains 'interesting' project theme via accents while keeping the card element uniform
  const isPink = backgroundColor === "pink";
  const accentGradient = isPink
    ? "from-pink-500 to-rose-500"
    : "from-purple-500 to-blue-500";

  const iconColor = isPink ? "text-pink-400" : "text-purple-400";
  const bgGlow = isPink ? "bg-pink-500/10" : "bg-purple-500/10";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8 }}
      className={`relative overflow-hidden rounded-3xl h-full group bg-[#161619] border border-white/5 shadow-xl hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300`}
    >
      {/* Top Gradient Line */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${accentGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="p-8 flex flex-col h-full relative z-10 items-center text-center">

        {/* Icon Container with Uniform Styling but Accent Colors */}
        <div className={`mb-6 p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:border-white/10 transition-colors relative overflow-hidden`}>
          {/* Subtle glow behind icon */}
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-tr ${accentGradient}`} />

          {Icon ? (
            <Icon size={40} className={`relative z-10 ${iconColor} drop-shadow-lg transition-transform duration-300 group-hover:scale-110`} />
          ) : imageSrc ? (
            <img src={imageSrc} alt="" className="w-12 h-12 object-contain relative z-10" />
          ) : null}
        </div>

        <div className="mt-auto space-y-1">
          {titleLines.map((line, i) => (
            <h3 key={i} className="text-lg font-bold text-gray-100 group-hover:text-white transition-colors leading-tight">
              {line}
            </h3>
          ))}
        </div>
      </div>

      {/* Hover Background Gradient Interaction */}
      <div className={`absolute -bottom-20 -right-20 w-40 h-40 ${bgGlow} blur-[60px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />

    </motion.div>
  );
};

export default Card;
