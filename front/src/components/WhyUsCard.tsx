import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import card1 from "../assets/downcard1.png";
import card2 from "../assets/downcard2.png";
import card3 from "../assets/downcard3.png";
import card4 from "../assets/downcard4.png";

interface CardProps {
  image: number
  titleLines: string[];
  description: string;
  delay?: number;
}



const WhyUsCard: React.FC<CardProps> = ({ image, titleLines, description, delay = 0.8 }) => {
  let img = ""


  switch(image){
    case 1:
        img = card1
        break;
    case 2:
        img = card2
        break;
    case 3:
        img = card3
        break;
    case 4:
        img = card4
        break;
        
  }

  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <motion.div
      
      className="relative inline-block ml-[80px] max-[457px]:ml-[40px]"
      style={{
        boxShadow: "0 15px 40px rgba(0, 0, 0, 0.35)",
        borderRadius: "30px",
      }}
    >
      <img src={img} alt="Opis obrazka" className="block" style={{ width: "250px", minWidth: "250px" }} />
      <div className="absolute flex flex-col text-center top-[190px] text-white px-3 py-1 rounded-md text-sm">
        {titleLines.map((line, idx) => (
          <p key={idx} className="font-bold text-xl text-[#4F58CA]">
            {line}
          </p>
        ))}
        <p
          className="font-bold text-base mt-2 text-transparent bg-clip-text bg-gradient-to-tr from-purple-900 to-blue-500"
          style={{ width: "220px", fontSize: '15px', lineHeight: '1.3' }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export default WhyUsCard;