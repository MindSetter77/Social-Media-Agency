import React from "react";
import WhyUsCard from "./WhyUsCard";
import {
  LuShieldCheck,
  LuTarget,
  LuWallet
} from "react-icons/lu";

import { MdDataObject } from "react-icons/md";

const WhyUs = () => {
  return (
    <section className="bg-[#0f0f12] py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-500 font-semibold tracking-wider uppercase text-sm">Nasze atuty</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Dlaczego warto z nami pracować?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <WhyUsCard
            icon={LuShieldCheck}
            titleLines={["Bezpieczeństwo i", "przejrzystość"]}
            description="Każdą współpracę opieramy na prostych, zrozumiałych warunkach. Otrzymujesz umowę oraz fakturę — dzięki temu masz pewność."
            delay={0.1}
          />
          <WhyUsCard
            icon={LuTarget}
            titleLines={["Twoje cele = nasz", "priorytet"]}
            description="Nie działamy według szablonów. Najpierw poznajemy Twoją markę i potrzeby — potem tworzymy strategię."
            delay={0.2}
          />
          <WhyUsCard
            icon={MdDataObject}
            titleLines={["Działamy na", "podstawie danych"]}
            description="Co miesiąc otrzymujesz jasne podsumowanie efektów. Wspólnie analizujemy wyniki i optymalizujemy działania."
            delay={0.3}
          />
          <WhyUsCard
            icon={LuWallet}
            titleLines={["Szanujemy Twój", "czas i budżet"]}
            description="Brak ukrytych kosztów. Wiesz za co płacisz i kiedy otrzymasz efekty naszej pracy."
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default WhyUs;