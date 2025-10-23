import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

import card1 from ".././assets/card1.png";
import card2 from ".././assets/card2.png";
import card3 from ".././assets/card3.png";
import card4 from ".././assets/card4.png";
import card5 from ".././assets/card5.png";
import card6 from ".././assets/card6.png";
import card7 from ".././assets/card7.png";

import Card from "./Card";

function SecondSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, {});
  const [hovered, setHovered] = useState(false);

  return (
    <section
      className="bg-gray-300 flex flex-col p-3 xl:p-10"
      aria-labelledby="section-heading"
    >
      <h2
        id="section-heading"
        className="text-black font-bold text-2xl xl:text-3xl ml-auto mr-auto mb-5"
      >
        Co oferujemy?
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,_minmax(180px,_1fr))] gap-0 xl:p-4">
        <Card
          imageSrc={card1}
          titleLines={["Gwarancja rozwoju", "konta"]}
          initialX={0}
          delay={0.2}
          backgroundColor="white"
          textColor="white"
          textTop={150}
        />

        <Card
          imageSrc={card2}
          titleLines={["Prowadzenie kont", "na Instagramie", "Facebooku..."]}
          initialX={0}
          delay={0.8}
          backgroundColor="white"
          textColor="black"
          textTop={120}
          textLeftMargins={[8, 6, 5]}
        />

        <Card
          imageSrc={card3}
          titleLines={[
            "Odpisywanie na",
            "wiadomości oraz",
            "komentarze klientów",
          ]}
          initialX={0}
          delay={1.4}
          backgroundColor="pink"
          textColor="black"
          textTop={125}
          textLeftMargins={[5, 5, 5]}
        />

        <Card
          imageSrc={card4}
          titleLines={["Tworzenie grafik", "wideo oraz treści"]}
          initialX={0}
          delay={2}
          backgroundColor="white"
          textColor="black"
          textTop={145}
          textLeftMargins={[0, 0]}
        />

        <Card
          imageSrc={card5}
          titleLines={["Planowanie oraz", "publikacja postów"]}
          initialX={0}
          delay={0}
          backgroundColor="white"
          textColor="black"
          textTop={135}
          textLeftMargins={[5, 5]}
        />

        <Card
          imageSrc={card6}
          titleLines={["Raportowanie wyników", "i analiza danych"]}
          initialX={0}
          delay={0.8}
          backgroundColor="white"
          textColor="black"
          textTop={130}
          textLeftMargins={[0, 0]}
        />

        <Card
          imageSrc={card7}
          titleLines={[
            "Obsługa kampanii",
            "reklamowych",
            "(Meta Ads, Google Ads)",
          ]}
          initialX={0}
          delay={0.2}
          backgroundColor="white"
          textColor="white"
          textTop={50}
          textLeftMargins={[0, 0, 5]}
        />
      </div>
    </section>
  );
}

export default SecondSection;
