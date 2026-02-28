import React, { useEffect } from "react";
import { animate } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Card from "./Card";
import {
  LuTrendingUp,
  LuSmartphone,
  LuMessageCircle,
  LuCamera,
  LuCalendarClock,
  LuMegaphone
} from "react-icons/lu";

import { FaRobot } from "react-icons/fa6";

function Counter({ from, to }: { from: number; to: number }) {
  const nodeRef = React.useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(from, to, {
      duration: 2.5,
      onUpdate(value) {
        node.textContent = value.toFixed(0);
      },
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [from, to]);

  return <span ref={nodeRef} />;
}

function SecondSection() {
  const { ref, inView } = useInView({
    triggerOnce: false, // <-- WAŻNE: animacja może się powtarzać
    threshold: 0.1,
  });

  const cards = [
    { icon: LuTrendingUp, title: ["Gwarancja", "rozwoju konta"], bg: "white", delay: 0 },
    { icon: LuSmartphone, title: ["Prowadzenie", "kont Social Media"], bg: "white", delay: 0.1 },
    { icon: LuMessageCircle, title: ["Moderacja", "24/7"], bg: "pink", delay: 0.2 },
    { icon: LuCamera, title: ["Tworzenie treści", "Foto / Wideo"], bg: "white", delay: 0.3 },
    { icon: LuCalendarClock, title: ["Planowanie", "i publikacja"], bg: "white", delay: 0.4 },
    { icon: LuCalendarClock, title: ["Raportowanie", "wyników"], bg: "white", delay: 0.5 },
    { icon: LuMegaphone, title: ["Kampanie", "reklamowe"], bg: "white", delay: 0.6 },
    { icon: FaRobot, title: ["Implementacja AI", "Automatyzacja dowolnych procesów"], bg: "white", delay: 0.6 },
  ];

  const stats = [
    { number: 100, label: "Zaangażowania w Twój projekt", suffix: "%" },
    { number: 3, label: "Dni na start kampanii", suffix: "" },
    { number: 3, label: "Osób w zespole", suffix: "" },
    { number: 100, label: "Indywidualnego podejścia", suffix: "%" },
  ];

  return (
    <section className="bg-[#0f0f12] py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-white/5 pb-12">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center">
              <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2 font-outfit">
                {inView ? (
                  <Counter
                    key={`${stat.number}-${inView}`} // <-- reset animacji przy każdym wejściu
                    from={0}
                    to={stat.number}
                  />
                ) : 0}
                {stat.suffix}
              </span>
              <span className="text-sm md:text-base text-gray-400 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Offers Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-2">Co oferujemy?</h2>
          <p className="text-gray-400">Rozpoczynamy Twoją drogę w social media – testujemy, optymalizujemy, rośniemy razem.</p>
        </div>

        {/* Using a responsive grid compatible with 7 items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
          {cards.map((card, index) => (
            <Card
              key={index}
              icon={card.icon}
              titleLines={card.title}
              backgroundColor={card.bg}
              delay={card.delay}
            />
          ))}


        </div>
      </div>
    </section>
  );
}

export default SecondSection;
