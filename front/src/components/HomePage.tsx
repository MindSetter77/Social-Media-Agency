import React, { useEffect, useState } from "react";
import graphImage from ".././assets/graph.png";
import phoneDown from ".././assets/phonedown.png";
import phoneUp from ".././assets/phoneup.png";
import phoneUp2 from ".././assets/phoneup2.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Navbar from "./Navbar";

interface HomePageInterface {
  scrollToContact: () => void;
  scrollToPlans: () => void;
}

function HomePage({ scrollToContact, scrollToPlans }: HomePageInterface) {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.2, // Lowered threshold for better mobile trigger
  });

  const [enterDone, setEnterDone] = useState(false);

  useEffect(() => {
    if (inView) {
      setEnterDone(false);
      const timeout = setTimeout(() => {
        setEnterDone(true);
      }, 1000);

      return () => clearTimeout(timeout);
    } else {
      setEnterDone(false);
    }
  }, [inView]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#0f0f12] overflow-x-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <Navbar scrollToContact={scrollToContact} scrollToPlans={scrollToPlans} />

      <main className="flex-grow max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between pt-24 lg:pt-0 relative z-10">

  {/* TEXT */}
  <motion.section
    ref={ref}
    initial={{ opacity: 0, x: -50 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="lg:w-1/2 flex flex-col items-start text-left mb-16 lg:mb-0"
  >
    <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
      <span className="text-sm font-semibold text-purple-300">
        🚀 Elevate Your Brand
      </span>
    </div>

    <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
      Budujemy marki,<br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
        które przyciągają.
      </span>
    </h1>

    <p className="text-lg lg:text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
      Zwiększ widoczność swojej marki, zbuduj zaufanie wśród klientów i
      przyciągnij realny ruch dzięki przemyślanym działaniom w social media.
    </p>

    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={scrollToPlans}
      className="relative group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-bold text-white shadow-lg shadow-purple-600/25 overflow-hidden"
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      <span className="relative">Zacznij teraz</span>
    </motion.button>
  </motion.section>

  {/* 3D PHONE */}
  <div className="lg:w-1/2 flex justify-center">
    <div className="relative w-[390px] h-[272px] xl:w-[750px] xl:h-[523px]">

      {/* phoneDown */}
      <motion.img
        ref={ref}
        src={phoneDown}
        initial={{ opacity: 0, y: 50 }}
        animate={
          inView
            ? !enterDone
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -10, 0] }
            : {}
        }
        transition={
          enterDone
            ? {
                duration: 3,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
            : { duration: 1, ease: "easeOut" }
        }
        className="absolute inset-0 w-full h-full object-contain z-0"
        alt="Phone mockup"
      />

      {/* phoneUp */}
      <motion.img
        ref={ref}
        src={phoneUp}
        initial={{ y: -200, opacity: 0 }}
        animate={
          inView
            ? enterDone
              ? { y: [0, -20, 0], opacity: 1 }
              : { y: 0, opacity: 1 }
            : { y: -200, opacity: 0 }
        }
        transition={
          enterDone
            ? {
                duration: 3,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
            : { duration: 1, ease: "easeOut" }
        }
        className="absolute inset-0 w-full h-full object-contain z-10"
        alt="Floating phone"
      />

      {/* phoneUp2 */}
      <motion.img
        ref={ref}
        src={phoneUp2}
        initial={{ y: -400, opacity: 0 }}
        animate={
          inView
            ? enterDone
              ? { y: [0, -30, 0], opacity: 1 }
              : { y: 0, opacity: 1 }
            : { y: -200, opacity: 0 }
        }
        transition={
          enterDone
            ? {
                duration: 3,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
            : { duration: 1, ease: "easeOut" }
        }
        className="absolute inset-0 w-full h-full object-contain z-20"
        alt="Additional phone mockup"
      />

    </div>
  </div>

</main>

    </div>
  );
}

export default HomePage;
