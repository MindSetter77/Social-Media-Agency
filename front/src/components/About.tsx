import React from "react";
import SecondNav from "./SecondNav";
import { motion } from "framer-motion";
import {
  LuBrainCircuit,
  LuPalette,
  LuRocket,
  LuLayers,
  LuZap,
} from "react-icons/lu";

import { TbWorldWww } from "react-icons/tb";
import { BsRobot } from "react-icons/bs";

function About() {
  const [activeServiceIndex, setActiveServiceIndex] = React.useState(0);

  const features = [
    {
      icon: LuBrainCircuit,
      title: "Analityka + Kreatywność",
      description:
        "Jesteśmy zespołem, w którym inżynierowie pracują ramię w ramię z artystami. Łączymy twarde dane z niebanalnym designem, by dostarczać wyniki, a nie tylko 'ładne obrazki'.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: LuRocket,
      title: "Strategia Growth",
      description:
        "Nie strzelamy na ślepo. Każde działanie jest częścią większego planu. Budujemy lejki sprzedażowe i strategie komunikacji, które skalują Twój biznes w długim terminie.",
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: LuPalette,
      title: "Design System",
      description:
        "Twój brand musi być zapamiętywalny. Tworzymy spójne systemy wizualne, które wyróżniają się w gąszczu contentu i budują silną tożsamość marki.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  const services = [
    {
      name: "Zarządzanie social media",
      icon: LuLayers,
      description:
        "Kompleksowa obsługa profili społecznościowych. Od strategii, przez harmonogram postów, aż po moderację komentarzy i budowanie zaangażowanej społeczności. Twoja marka będzie żyła i oddychała w rytmie social media.",
      details: ["Strategia Contentowa", "Community Management", "Raportowanie", "Crisis Management"]
    },
    {
      name: "Tworzenie kontentu (Zdjęcia/Video)",
      icon: LuPalette,
      description:
        "Profesjonalne sesje zdjęciowe i produkcja wideo. Tworzymy content, który nie tylko wygląda, ale przede wszystkim sprzedaje i buduje wizerunek eksperta. Od Reelsów po pełnometrażowe produkcje.",
      details: ["Fotografia Produktowa", "Video Marketing", "Montaż i Postprodukcja", "Scenariusze"]
    },
    {
      name: "Reklamy (Ads)",
      icon: LuZap,
      description:
        "Skuteczne kampanie reklamowe w ekosystemach Meta i Google. Precyzyjne targetowanie, ciągła optymalizacja i maksymalizacja zwrotu z inwestycji (ROAS). Nie przepalamy budżetu – inwestujemy go.",
      details: ["Facebook & Instagram Ads", "Google Ads", "Remarketing", "Analiza Konwersji"]
    },
    {
      name: "Raportowanie i Analityka",
      icon: LuRocket,
      description:
        "Przejrzyste raporty i wnioski z danych. Wiesz dokładnie, na co idzie Twój budżet i jakie przynosi efekty. Żadnych domysłów, tylko twarde fakty i liczby, które pomagają podejmować decyzje.",
      details: ["Audyty Analityczne", "Konfiguracja GA4", "Raporty Miesięczne", "Data Visualization"]
    },
    {
      name: "Tworzenie stron WWW",
      icon: TbWorldWww,
      description:
        "Nowoczesne, responsywne strony internetowe zoptymalizowane pod kątem konwersji i SEO. Twoja wizytówka w sieci, która pracuje na Twój sukces 24/7, zachwycając designem i funkcjonalnością.",
      details: ["UX/UI Design", "Development (React/Next.js)", "Optymalizacja Prędkości", "SEO On-site"]
    },
    {
      name: "Implementacja systemów AI",
      icon: BsRobot,
      description:
        "Automatyzacja procesów i wdrażanie rozwiązań opartych o sztuczną inteligencję. Oszczędzaj czas i zasoby, pozwalając technologii pracować za Ciebie. Wdrażamy chatboty, automatyzacje i customowe modele.",
      details: ["Automatyzacja Procesów", "Chatboty AI", "Integracje API", "Konsultacje AI"]
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f12] text-white overflow-hidden relative selection:bg-purple-500/30">
      <SecondNav />

      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] opacity-60" />
      </div>

      <main className="container mx-auto px-6 py-20 md:py-32 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="text-sm font-semibold text-purple-300 tracking-wide uppercase">
              O Nas
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            Tworzymy marki, które
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              zostają w pamięci.
            </span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed font-light">
            Social Runners to więcej niż agencja. To połączenie analitycznego
            chłodu i artystycznego ognia. Sprawiamy, że Twój biznes nie tylko
            wygląda świetnie, ale przede wszystkim –{" "}
            <span className="text-white font-medium">działa i zarabia.</span>
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-[#161619] border border-white/5 hover:border-purple-500/30 transition-all duration-300 group hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Services Section */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Kompletny ekosystem
              <span className="block text-gray-500 mt-2">dla Twojego biznesu</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Interactive Navigation */}
            <div className="lg:col-span-5 space-y-3">
              {services.map((item, idx) => {
                const isActive = activeServiceIndex === idx;
                return (
                  <motion.button
                    key={idx}
                    onClick={() => setActiveServiceIndex(idx)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center group relative overflow-hidden ${isActive
                        ? "bg-white/10 border-purple-500/50 shadow-lg shadow-purple-500/10"
                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
                      } border`}
                  >
                    <div className={`p-3 rounded-xl mr-4 transition-colors duration-300 ${isActive ? "bg-purple-500 text-white" : "bg-[#0f0f12] text-purple-400 group-hover:text-purple-300"
                      }`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className={`text-lg font-medium transition-colors ${isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"
                      }`}>
                      {item.name}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-purple-500/5 z-[-1]"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Active Service Content */}
            <div className="lg:col-span-7">
              <motion.div
                key={activeServiceIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full bg-[#161619] border border-white/10 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden flex flex-col justify-center"
              >
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-8 shadow-lg shadow-purple-500/20">
                    {React.createElement(services[activeServiceIndex].icon, { className: "text-3xl text-white" })}
                  </div>

                  <h3 className="text-3xl font-bold mb-6 text-white">
                    {services[activeServiceIndex].name}
                  </h3>

                  <p className="text-lg text-gray-300 leading-relaxed mb-8">
                    {services[activeServiceIndex].description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services[activeServiceIndex].details?.map((detail, idx) => (
                      <div key={idx} className="flex items-center text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mission Section (Relocated) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[3rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 opacity-20" />
          <div className="absolute inset-0 backdrop-blur-3xl" />

          <div className="relative z-10 p-10 md:p-20 text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-8 backdrop-blur-md border border-white/10 animate-pulse">
              <span className="text-3xl">🚀</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-10 leading-tight">
              Nasza Misja
            </h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light">
              "Działamy z energią, uczciwie i bez zbędnych schematów. Nie
              jesteśmy kolejną agencją, która obiecuje gruszki na wierzbie.
              Interesuje nas Twój <span className="text-white font-semibold underline decoration-purple-500 underline-offset-4 decoration-2">realny wzrost</span>."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full bg-gray-800 border-4 border-[#121215] flex items-center justify-center text-sm"
                  >
                    👋
                  </div>
                ))}
              </div>
              <div className="text-center sm:text-left">
                <p className="text-white font-bold text-lg">Dołącz do nas</p>
                <p className="text-gray-400">Zbudujmy coś wielkiego razem.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default About;