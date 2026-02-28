import React from "react";
import SecondNav from "./SecondNav";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { LuArrowRight, LuTrendingUp, LuUsers, LuHeart } from "react-icons/lu";

// Assets
import post1 from "../assets/post1.png";
import post1p from "../assets/post1p.png";
import post2 from "../assets/post2.png";
import post2p from "../assets/post2p.png";
import post3 from "../assets/post3.png";
import post3p from "../assets/post3p.png";

import post5 from "../assets/post5.png";
import post5p from "../assets/post5p.png";
import post6 from "../assets/post6.jpg";
import post6p from "../assets/post6p.png";
import post7 from "../assets/post7.png";
import post7p from "../assets/post7p.png";

import post8 from "../assets/post8.png";
import post8p from "../assets/post8p.png";

import post9 from "../assets/post9.png";
import post9p from "../assets/post9p.png";

import post10 from "../assets/post10.png";
import post10p from "../assets/post10p.png";

import {
  LuLayers,
  LuPenTool,
  LuTarget,
  LuSmartphone,
  LuPalette,
  LuMegaphone,
} from "react-icons/lu";


function Portfolio() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.87, 0, 0.13, 1)",
    arrows: true, // Cleaner look, dots are enough for this style
  };

  const projects = [
    {
      img1: post1,
      img2: post1p,
      category: "Gastronomia / Kawiarnia",
      title: "Morning Coffee – Promocja weekendowa",
      description:
        "Przygotowaliśmy wizualną kampanię promocyjną dla kawiarni z okazji weekendowej zniżki 50%. Dynamiczne grafiki i atrakcyjna typografia skutecznie przyciągają uwagę klientów.",
      stats: [
        { icon: LuLayers, value: "Post + Story", label: "Format" },
        { icon: LuPenTool, value: "Grafika + Copy", label: "Zakres prac" },
      ],
      color: "from-purple-500 to-indigo-500",
    },
    {
      img1: post2,
      img2: post2p,
      category: "E-Commerce / Retail",
      title: "Super Przecena – Kampania zakupowa",
      description:
        "Nowoczesny post promocyjny dla sklepu internetowego z okazji wyprzedaży -50%. Jasna grafika i czytelne CTA skupiają uwagę na promocji.",
      stats: [
        { icon: LuTarget, value: "Kampania sprzedażowa", label: "Typ" },
        { icon: LuSmartphone, value: "Social Media", label: "Kanał" },
      ],
      color: "from-pink-500 to-rose-500",
    },
    {
      img1: post3,
      img2: post3p,
      category: "Gastronomia / Wypieki",
      title: "Tłusty Czwartek – Pączki",
      description:
        "Post promujący ofertę na tłusty czwartek. Apetyczne zdjęcia i wyrazista typografia budują klimat święta.",
      stats: [
        { icon: LuPalette, value: "Key Visual", label: "Element" },
        { icon: LuPenTool, value: "Branding + Copy", label: "Zakres prac" },
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      img1: post8,
      img2: post8p,
      category: "Catering Dietetyczny",
      title: "Zdrowo i Roślinnie",
      description:
        "Post promujący catering wegetariański. Naturalna estetyka i spokojna kolorystyka podkreślają zdrowy styl życia.",
      stats: [
        { icon: LuTarget, value: "Budowa wizerunku", label: "Cel" },
        { icon: LuLayers, value: "Content Social", label: "Format" },
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      img1: post7,
      img2: post7p,
      category: "Fitness & Sport",
      title: "Forma na Start",
      description:
        "Dynamiczny post reklamowy siłowni z naciskiem na energię, promocję cenową i dostępność zajęć.",
      stats: [
        { icon: LuMegaphone, value: "Kampania promocyjna", label: "Typ" },
        { icon: LuPenTool, value: "Grafika + Koncepcja", label: "Zakres prac" },
      ],
      color: "from-yellow-500 to-orange-500",
    },
    {
      img1: post5,
      img2: post5p,
      category: "Gastronomia / Cukiernia",
      title: "Słodkie Otwarcie",
      description:
        "Post promujący otwarcie nowej cukierni. Emocjonalny przekaz i apetyczne zdjęcia budują pozytywne skojarzenia z marką.",
      stats: [
        { icon: LuLayers, value: "Launch Campaign", label: "Typ projektu" },
        { icon: LuPalette, value: "Identyfikacja wizualna", label: "Element" },
      ],
      color: "from-pink-500 to-fuchsia-500",
    },
    {
      img1: post6,
      img2: post6p,
      category: "Wydarzenia & Społeczność",
      title: "Dzień Dziecka",
      description:
        "Kolorowa kampania promująca szkolne wydarzenie. Radosne grafiki i czytelna komunikacja zwiększają atrakcyjność wydarzenia.",
      stats: [
        { icon: LuTarget, value: "Promocja wydarzenia", label: "Cel" },
        { icon: LuSmartphone, value: "Facebook / Instagram", label: "Platforma" },
      ],
      color: "from-blue-400 to-indigo-500",
    },
    {
      img1: post9,
      img2: post9p,
      category: "Usługi dla Zwierząt",
      title: "Hotel dla Psów",
      description:
        "Kampania promująca hotel dla psów w sezonie wakacyjnym. Wizualny nacisk na komfort i bezpieczeństwo pupili.",
      stats: [
        { icon: LuMegaphone, value: "Sezonowa kampania", label: "Typ" },
        { icon: LuPenTool, value: "Grafika + Strategia", label: "Zakres prac" },
      ],
      color: "from-amber-400 to-yellow-500",
    },
    {
      img1: post10,
      img2: post10p,
      category: "Rolnictwo & Eko",
      title: "Jabłka Prosto z Natury",
      description:
        "Promocja lokalnego producenta ekologicznych jabłek. Naturalna estetyka i mocne CTA przyciągają uwagę odbiorców.",
      stats: [
        { icon: LuTarget, value: "Promocja produktu", label: "Cel" },
        { icon: LuLayers, value: "Social Media Content", label: "Format" },
      ],
      color: "from-green-500 to-lime-500",
    },
  ];


  return (
    <div className="min-h-screen bg-[#0f0f12] text-white relative overflow-hidden">
      <SecondNav />
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16 flex flex-col justify-center min-h-[calc(100vh-80px)]">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
            <span className="text-sm font-semibold text-gray-300">
              Nasze Realizacje
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-6 tracking-tight">
            Tworzymy Content, który Działa
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Każdy projekt to unikalna historia marki. Nie używamy gotowych
            szablonów – tworzymy autorski styl dopasowany do Twoich celów
            biznesowych i estetyki.
          </p>
        </div>

        <div className="max-w-6xl mx-auto w-full">
          <Slider {...settings} className="portfolio-slider">
            {projects.map((project, index) => (
              <div key={index} className="outline-none px-4 py-4">
                <div className="bg-[#161619] border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl hover:border-white/10 transition-colors duration-500 group">
                  <div className="flex flex-col lg:flex-row min-h-[550px]">
                    {/* LEWA STRONA - CONTENT */}
                    <div className="lg:w-5/12 p-8 md:p-12 flex flex-col justify-center relative order-2 lg:order-1">
                      {/* Decorative gradient blob behind text */}
                      <div
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-br ${project.color} opacity-5 blur-[80px] rounded-full pointer-events-none`}
                      />

                      <div className="relative z-10">
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${project.color} bg-opacity-10 border border-white/10 mb-6 w-fit`}
                        >
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                          <span className="text-xs font-bold uppercase tracking-wider text-white">
                            {project.category}
                          </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                          {project.title}
                        </h2>

                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                          {project.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                          {project.stats.map((stat, i) => (
                            <div
                              key={i}
                              className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300"
                            >
                              <div className="flex items-center gap-2 text-gray-400 mb-2">
                                <stat.icon className="w-4 h-4" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">
                                  {stat.label}
                                </span>
                              </div>
                              <div className="text-base sm:text-lg font-bold text-white leading-tight">
                                {stat.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* PRAWA STRONA - GRAFIKI */}
                    <div className="lg:w-7/12 relative bg-[#1a1a1d]/50 overflow-hidden flex items-center justify-center p-8 md:p-12 order-1 lg:order-2 group-hover:scale-[1.01] transition-transform duration-700">
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500`}
                      />

                      <div className="relative flex items-center justify-center w-full max-w-[600px] h-[380px] sm:h-[420px] md:h-[460px]">

                        {/* Obraz 1 (Post) */}
                        <img
                          src={project.img1}
                          alt={`${project.title} post view`}
                          className="w-[55%] h-auto object-contain rounded-xl shadow-2xl z-20 relative transform transition-transform duration-500 group-hover:-translate-x-4 group-hover:-rotate-2"
                        />

                        {/* Obraz 2 (Phone) */}
                        <img
                          src={project.img2}
                          alt={`${project.title} phone view`}
                          className="w-[40%] h-auto object-contain z-10 absolute right-[5%] bottom-[5%] drop-shadow-2xl transform transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-3 scale-110"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style jsx global>{`
        .portfolio-slider .slick-dots {
          bottom: -40px;
        }
        .portfolio-slider .slick-dots li button:before {
          font-size: 10px;
          color: #4b5563; /* gray-600 */
          opacity: 0.5;
          transition: all 0.3s ease;
        }
        .portfolio-slider .slick-dots li.slick-active button:before {
          color: #a855f7; /* purple-500 */
          opacity: 1;
          font-size: 12px;
        }
      `}</style>
    </div>
  );
}

export default Portfolio;
