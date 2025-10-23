import React from "react";
import SecondNav from "./SecondNav";
import Slider from "react-slick";
import { useState, useEffect } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import post1 from "../assets/post1.png";
import post1p from "../assets/post1p.png";

import post2 from "../assets/post2.png";
import post2p from "../assets/post2p.png";

import post3 from "../assets/post3.png";
import post3p from "../assets/post3p.png";

import post5 from "../assets/post4.png";
import post5p from "../assets/post4p.png";

import post4 from "../assets/post5.png";
import post4p from "../assets/post5p.png";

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

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function Portfolio() {
  const width = useWindowWidth()

  const posts = [
    { img1: post1, img2: post1p },
    { img1: post2, img2: post2p },
    { img1: post3, img2: post3p },

    { img1: post8, img2: post8p },
    { img1: post9, img2: post9p },
    { img1: post10, img2: post10p },
    { img1: post7, img2: post7p },
    { img1: post4, img2: post4p },
    
    { img1: post5, img2: post5p },
    { img1: post6, img2: post6p },
    
    
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1, // jeden slajd = para obrazków
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // na mobile pokaż jeden obrazek
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          customPaging: () => <div className="w-3 h-3 bg-white rounded-full"></div>,
        },
      },
    ],
  };

  return (
    <div className="relative flex flex-col w-screen overflow-hidden bg-gradient-to-r from-[#1E1941] to-[#3C3D8A]">
      <SecondNav />
      <div className="flex flex-col items-center justify-center h-full w-full gap-8  px-4">
        
        <p className="text-4xl font-bold ">Nasze portfolio</p>
        <p className="text-s" style={{marginBottom: '0px'}}>Wszystkie posty są tworzone w stylu wskazanym przez zleceniodawcę. To ty masz wpływ na to jak wygląda twój post!</p>
        
        <div className={`flex ${width > 999 ? ('max-w-[900px]') : ('w-full p-10')} mb-10`}>
        <Slider {...settings} className="w-full">
          {posts.map((post, index) => (
            <div key={index} className="flex justify-center">
              <div className={`flex ${width < 1000 ? ('flex-col') : (null)} flex-wrap justify-center gap-4`}>
                <img
                  src={post.img1}
                  alt=""
                  className={`object-contain mt-[50px] ${width<1000 ? ('ml-auto mr-auto') : ('mr-[20px]')}`}
                  style={{
                    width: "400px",
                    height: "auto",
                    maxHeight: "500px" // limit wysokości slajdu
                  }}
                />
                <img
                  src={post.img2}
                  alt=""
                  className={`${width<1000 ? ('ml-auto mr-auto mb-[100px]') : (null)}`}
                  style={{ width: "300px", height: "auto" }}
                />
              </div>
            </div>
          ))}
        </Slider>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
