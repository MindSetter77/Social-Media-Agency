import React from "react";
import { motion } from "framer-motion";

const CheckIcon = () => (
  <svg className="w-5 h-5 text-purple-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

interface plansInterface {
  scrollToContact: () => void;
}

function Plans({ scrollToContact }: plansInterface) {
  return (
    <section className="py-20 bg-[#0f0f12] text-white relative overflow-hidden" id="offer">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
          >
            Cennik współpracy
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            Wybierz model współpracy dopasowany do etapu rozwoju Twojej firmy. Nie sprzedajemy postów – budujemy strategię i wspieramy wzrost Twojego biznesu.
          </motion.p>
        </div>

        {/* Onboarding Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="bg-gradient-to-r from-purple-900/10 to-blue-900/10 border border-purple-500/20 rounded-3xl p-8 md:p-10 backdrop-blur-sm hover:border-purple-500/40 transition-colors duration-300">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="flex-1 text-left">
                <div className="uppercase tracking-wider text-xs font-bold text-purple-400 mb-3 bg-purple-500/10 inline-block px-3 py-1 rounded-full">Onboarding</div>
                <h3 className="text-3xl font-bold mb-4 text-white">Wdrożenie i strategia</h3>
                <p className="text-gray-300 mb-6 text-lg">Profesjonalne przygotowanie do współpracy.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {['Audyt obecnych działań', 'Analiza konkurencji', 'Opracowanie strategii komunikacji', 'Plan contentowy na pierwszy miesiąc', 'Konfiguracja narzędzi i kont'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                        <CheckIcon />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center md:text-right shrink-0 bg-white/5 p-6 rounded-2xl min-w-[200px] border border-white/5">
                <div className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">1000 zł</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide font-medium">Opłata jednorazowa</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Monthly Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-20 items-stretch">
          {/* START */}
          <PlanCard
            title="START"
            price="1200 zł"
            description="Dla małych firm budujących obecność online."
            features={[
              'Prowadzenie 1 platformy (IG lub FB)',
              'Regularne publikacje',
              'Podstawowa moderacja',
              'Raport miesięczny',
              'Stały kontakt mailowy'
            ]}
            cta="Umów konsultację"
            delay={0.1}
            scrollToContact={scrollToContact}

          />

          {/* GROWTH */}
          <PlanCard
            title="GROWTH"
            price="2000 zł"
            description="Dla firm, które chcą generować zapytania i rozwijać markę."
            features={[
              'Prowadzenie 1–2 platform (IG + FB)',
              'Strategia contentowa',
              'Tworzenie treści (posty, reels, stories)',
              'Rozwój społeczności',
              'Moderacja i obsługa zapytań',
              'Raport z analizą i rekomendacjami',
              'Wsparcie przy kampaniach reklamowych'
            ]}
            cta="Wybierz ten pakiet"
            isFeatured={true}
            badge="Najczęściej wybierany"
            delay={0.2}
            scrollToContact={scrollToContact}
          />

          {/* SCALE */}
          <PlanCard
            title="SCALE"
            price="3500 zł+"
            description="Dla firm nastawionych na sprzedaż i skalowanie działań."
            features={[
              'Pełna strategia komunikacji',
              'Zaawansowany content (wideo / reels)',
              'Rozbudowana analiza wyników',
              'Optymalizacja działań',
              'Ścisła współpraca i konsultacje',
              'Wsparcie sprzedażowe',
              'Priorytetowa obsługa'
            ]}
            cta="Porozmawiajmy o współpracy"
            delay={0.3}
            scrollToContact={scrollToContact}
          />
        </div>

        {/* Ads Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#15151a] border border-white/10 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden group hover:border-purple-500/30 transition-colors duration-500">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

            <h3 className="text-2xl md:text-3xl font-bold mb-4 mt-2">Obsługa kampanii reklamowych (Meta Ads)</h3>
            <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg">
              Tworzymy i optymalizujemy kampanie nastawione na realne wyniki – sprzedaż, zapytania i ruch.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="bg-white/5 px-8 py-6 rounded-2xl border border-white/5 min-w-[200px]">
                <div className="text-3xl font-bold text-white mb-2">800 zł <span className="text-lg font-normal text-gray-500">/ msc</span></div>
                <div className="text-sm text-gray-400 font-medium">Obsługa kampanii</div>
              </div>
              <div className="hidden md:block text-2xl text-gray-600">+</div>
              <div className="bg-white/5 px-8 py-6 rounded-2xl border border-white/5 min-w-[200px]">
                <div className="text-3xl font-bold text-white mb-2">10%</div>
                <div className="text-sm text-gray-400 font-medium">Budżetu reklamowego</div>
              </div>
            </div>
          </div>
        </motion.div>


        {/* Tech Solutions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto mt-20"
        >
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Rozwiązania technologiczne dla Twojego biznesu
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Poza marketingiem pomagamy firmom budować nowoczesne zaplecze technologiczne – od stron internetowych po automatyzacje i wdrożenia AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Web Development Card */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="bg-[#15151a] border border-white/10 rounded-3xl p-8 md:p-10 hover:border-blue-500/30 transition-colors duration-300 flex flex-col"
            >
              <div className="mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Strony internetowe</h3>
                <p className="text-gray-400 leading-relaxed">
                  Projektujemy nowoczesne, szybkie i zoptymalizowane pod sprzedaż strony internetowe dopasowane do Twojego modelu biznesowego.
                </p>
              </div>

              <div className="w-full h-[1px] bg-white/5 mb-6" />

              <ul className="space-y-4 mb-8 flex-1">
                {['Strona wizytówkowa', 'Strona sprzedażowa (landing page)', 'Strona firmowa', 'Integracja z reklamami i analityką', 'Optymalizacja pod konwersję'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="text-xl font-bold text-white mb-4">Wycena indywidualna <span className="text-sm font-normal text-gray-500">(od 3000 zł)</span></div>
                <button onClick={() => scrollToContact()} className="w-full py-4 rounded-xl font-bold text-sm tracking-wide border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 text-white transition-all duration-300">
                  Zapytaj o wycenę
                </button>
              </div>
            </motion.div>

            {/* AI Implementation Card */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              className="bg-[#15151a] border border-blue-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden group hover:border-purple-500/40 transition-colors duration-300 flex flex-col shadow-2xl shadow-blue-900/10"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none" />

              <div className="mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-6 text-purple-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">Implementacja sztucznej inteligencji</h3>
                <p className="text-gray-400 leading-relaxed">
                  Wdrażamy rozwiązania AI dopasowane do potrzeb Twojej firmy – automatyzacje, chatboty, generowanie treści, wsparcie obsługi klienta i procesów sprzedażowych.
                </p>
              </div>

              <div className="w-full h-[1px] bg-white/5 mb-6 relative z-10" />

              <ul className="space-y-4 mb-8 flex-1 relative z-10">
                {['Automatyzacje marketingowe', 'Chatboty sprzedażowe', 'Systemy odpowiadania na zapytania', 'Generowanie treści', 'Integracje z CRM', 'Indywidualne wdrożenia'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto relative z-10">
                <div className="text-xl font-bold text-white mb-4">Wycena indywidualna</div>
                <button onClick={() => scrollToContact()} className="w-full py-4 rounded-xl font-bold text-sm tracking-wide bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 hover:border-purple-500/50 hover:from-blue-600/30 hover:to-purple-600/30 text-white transition-all duration-300 shadow-lg shadow-purple-900/10">
                  Porozmawiaj o wdrożeniu
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section >
  );
}

function PlanCard({ title, price, description, features, cta, isFeatured = false, badge, delay, scrollToContact }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className={`relative rounded-3xl p-8 flex flex-col h-full transition-all duration-300 ${isFeatured
        ? 'bg-[#1a1a20] border-2 border-purple-500/30 shadow-2xl shadow-purple-500/10 md:scale-105 z-10'
        : 'bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10'
        }`}
    >
      {isFeatured && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-[60px] pointer-events-none -mr-10 -mt-10" />
      )}

      {badge && (
        <div className="absolute -top-4 inset-x-0 flex justify-center">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg shadow-purple-900/40">
            {badge}
          </span>
        </div>
      )}

      <div className="mb-8 relative z-10 text-left">
        <h3 className={`text-xl font-bold mb-3 ${isFeatured ? 'text-purple-400' : 'text-white'}`}>{title}</h3>
        <div className="text-4xl font-bold mb-4 text-white tracking-tight">{price} <span className="text-sm font-normal text-gray-500 ml-1">/ msc</span></div>
        <p className="text-sm text-gray-400 leading-relaxed min-h-[40px]">{description}</p>
      </div>

      <div className="w-full h-[1px] bg-white/10 mb-8" />

      <ul className="space-y-4 mb-8 flex-1 relative z-10 text-left">
        {features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-300 group">
            <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${isFeatured ? 'bg-purple-500/20 text-purple-400 group-hover:bg-purple-500 group-hover:text-white' : 'bg-white/10 text-gray-400 group-hover:bg-white/20'
              }`}>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 relative z-10 overflow-hidden group ${isFeatured
        ? 'text-white shadow-lg shadow-purple-500/25'
        : 'text-white border border-white/10 hover:border-white/30 bg-transparent'
        }`}>
        {isFeatured ? (
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
        <span className="relative z-10 flex items-center justify-center gap-2" onClick={() => scrollToContact()}>
          {cta}
          {isFeatured && (
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          )}
        </span>
      </button>
    </motion.div>
  );
}

export default Plans;
