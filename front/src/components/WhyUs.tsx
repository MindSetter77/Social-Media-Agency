import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import WhyUsCard from "./WhyUsCard";
import {motion, useInView} from 'framer-motion'
import { useRef } from "react";

const WhyUs = () => {

  const ref = useRef(null);
  const isInView = useInView(ref, {});
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1120,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <motion.div 
    ref={ref}
      initial={{ opacity: 0, x: +50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    className={`bg-gradient-to-r from-[#C471ED] via-[#6A7FDB] to-[#296DF4]



 py-10 px-4`}>
      <p className="text-2xl font-bold mb-7 text-center text-white">
        Dlaczego warto z nami pracować?
      </p>

      <div className="max-w-6xl mx-auto w-[90%]">
        <Slider {...settings}>
          <WhyUsCard
            image={1}
            titleLines={["Bezpieczeństwo i", "przejrzystość"]}
            description="Każdą współpracę opieramy na prostych, zrozumiałych warunkach. Otrzymujesz umowę oraz fakturę — dzięki temu masz pewność, że wszystko jest legalne, uporządkowane i profesjonalne."
            delay={0.8}
          />
          <WhyUsCard
            image={2}
            titleLines={["Twoje cele = nasz", "priorytet"]}
            description="Nie działamy według szablonów. Najpierw poznajemy Twoją markę, grupę docelową i potrzeby — dopiero potem tworzymy dopasowaną strategię komunikacji i treści."
            delay={1.0}
          />
          <WhyUsCard
            image={3}
            titleLines={["Działam na podstawie danych, nie domysłów"]}
            description="Co miesiąc otrzymujesz jasne podsumowanie efektów moich działań: statystyki postów, zasięgi, interakcje, efekty kampanii reklamowych. Wspólnie analizujemy wyniki i optymalizujemy strategię."
            delay={1.2}
          />
          <WhyUsCard
            image={4}
            titleLines={["Szanuję Twój czas", "i budżet"]}
            description="Od początku wiesz, co robię, kiedy to zrobię i ile to kosztuje. Nie ma ukrytych kosztów, luźnych terminów czy niejasnych zakresów."
            delay={1.4}
          />
        </Slider>
      </div>
    </motion.div>
  );
};

export default WhyUs;