import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CardProps {
  imageSrc: string;
  titleLines: string[];
  initialX: number;
  delay: number;
  backgroundColor?: string;
  textColor?: string;
  textTop?: number;
  textLeftMargins?: number[];
  width?: string;
}

const Card: React.FC<CardProps> = ({
  imageSrc,
  titleLines,
  initialX,
  delay,
  backgroundColor = "white",
  textColor = "black",
  textTop = 180,
  textLeftMargins,
  width = "180px",
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hovered, setHovered] = useState(false);

  const cardTitle = titleLines.join(" "); // dla alt text

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: -100 }}
      animate={isInView ? { opacity: 1, y: 0, scale: hovered ? 1.2 : 1 } : {}}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: isInView ? 0 : delay,
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative block rounded-3xl overflow-hidden mb-[30px] xl:mb-[0px]"
      style={{
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
        backgroundColor,
        width,
      }}
      aria-label={cardTitle}
    >
      <img
        src={imageSrc}
        alt={cardTitle}
        className="block w-full h-auto object-cover"
        loading="lazy"
      />

      <div
        className="absolute text-sm rounded-md"
        style={{
          top: textTop,
          color: textColor,
          width: "100%",
          paddingLeft: "12px",
          paddingRight: "12px",
          textAlign: "center",
          userSelect: "none",
        }}
      >
        {titleLines.map((line, i) => (
          <h3
            key={i}
            className="font-bold text-lg"
            style={{
              marginLeft:
                textLeftMargins && textLeftMargins[i]
                  ? textLeftMargins[i]
                  : 0,
            }}
          >
            {line}
          </h3>
        ))}
      </div>
    </motion.article>
  );
};

export default Card;
