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
    threshold: 0.3,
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
    <div className="relative flex flex-col xl:h-screen overflow-hidden bg-gradient-to-r from-[#1E1941] to-[#3C3D8A]">
      <Navbar scrollToContact={scrollToContact} scrollToPlans={scrollToPlans} />
      <div className="flex flex-col xl:flex-row xl:p-10 justify-center">
        <motion.section
          ref={ref}
          initial={{ opacity: 0, x: -100 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <h1
            className="mr-10 font-bold xl:mt-40 mt-[20px] xl:text-[50px] xl:ml-[100px] ml-[20px]"
            style={{ lineHeight: "1.1" }}
          >
            Budujemy marki, które przyciągają.
          </h1>

          <h2
            className="text-gray-300 xl:ml-[100px] ml-[20px] mt-[25px] xl:text-xl text-base font-normal"
          >
            Zwiększ widoczność swojej marki, zbuduj zaufanie wśród klientów i
            przyciągnij realny ruch dzięki przemyślanym działaniom w social
            media.
          </h2>

          <motion.button
            whileHover={{ scale: 1.05, opacity: 0.9 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-block cursor-pointer rounded-2xl border-2 border-purple-700 bg-gradient-to-r from-purple-500 to-purple-700 px-6 py-3 xl:ml-[100px] xl:mt-[30px] ml-[20px] mt-[15px] shadow-lg overflow-hidden text-gray-100 font-bold text-sm xl:text-xl drop-shadow-sm"
          >
            <span className="absolute inset-0 bg-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl" />
            Zacznij teraz!
          </motion.button>
        </motion.section>

        <div className="xl:w-[990px] w-[390px] mr-auto ml-auto">
          <div className="relative xl:w-[990px] xl:h-[690px] w:[390px] h-[272px]">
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
              className="absolute top-0 left-0 w-full h-full object-contain z-0"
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
              className="absolute top-0 left-0 w-full h-full object-contain z-10"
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
              className="absolute top-0 left-0 w-full h-full object-contain z-10"
              alt="Additional phone mockup"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
