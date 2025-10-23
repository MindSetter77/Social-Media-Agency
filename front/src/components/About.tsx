import React from "react";
import SecondNav from "./SecondNav";
import graphImage from '.././assets/amgraph.png';
import { motion } from 'framer-motion';
import { useInView } from "react-intersection-observer"
import { useState, useEffect } from "react";


function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function About() {
  const text1 = "Jesteśmy kreatywną agencją social media, która pomaga markom wyróżnić się w cyfrowym świecie. Łączymy strategię, design i technologię, aby tworzyć angażujące treści, budować silne społeczności i zwiększać realne zaangażowanie.";
  const text2 = "Nasz zespół to grupa specjalistów z doświadczeniem w marketingu, komunikacji i analizie danych. Wśród nas są zarówno inżynierowie, jak i magistrzy – łączy nas jedno: pasja do świata online i chęć tworzenia rzeczy, które mają znaczenie. Każdy z nas wnosi do zespołu unikalną perspektywę i konkretne umiejętności, dzięki czemu skutecznie łączymy kreatywność z analityką.";

  const text3 = "•Prowadzenie profili w mediach społecznościowych (Facebook, Instagram, LinkedIn i inne)";
  const text4 = "•Tworzenie treści foto i wideo";
  const text5 = "•Kampanie reklamowe (Meta Ads, Google Ads)";
  const text6 = "•strategie komunikacji i branding.";
  const text7 = "Działamy z energią, uczciwie i bez zbędnych schematów. Twoja marka – nasza misja.";

  const width = useWindowWidth()

  return (
    <div className="relative flex flex-col min-h-screen w-screen overflow-hidden bg-gradient-to-r from-[#1E1941] to-[#3C3D8A]">
      <SecondNav />

      <div className={`flex flex-col md:flex-row items-center justify-center ${width > 1200 ? ('w-[1200px] ml-auto mr-auto mt-[50px]') : (null)} px-4 gap-6`}>
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    animate={{opacity: 1, x: 0 }}
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    className="w-full"
  >
    <p className="text-2xl md:text-3xl font-bold mb-4 text-white">O nas</p>
    <p className="mb-2 text-base md:text-xl text-white">{text1}</p>
    <p className="mb-4 text-base md:text-xl text-white">{text2}</p>
    <p className="mb-2 text-base md:text-xl font-bold text-white">Nasze usługi obejmują:</p>
    <p className="mb-1 text-base md:text-xl text-white">{text3}</p>
    <p className="mb-1 text-base md:text-xl text-white">{text4}</p>
    <p className="mb-1 text-base md:text-xl text-white">{text5}</p>
    <p className="mb-4 text-base md:text-xl text-white">{text6}</p>
    <p className="mb-1 text-base md:text-xl font-bold text-white">{text7}</p>
  </motion.div>

  <motion.img

    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 } }
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    src={graphImage}
    alt="Graph"
    className="w-full max-w-xs md:max-w-md h-auto"
  />
</div>
    </div>
  );
}

export default About;