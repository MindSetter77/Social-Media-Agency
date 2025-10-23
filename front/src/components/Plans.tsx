import React, { useState, useEffect } from "react"
import { motion, useInView  } from "framer-motion";
import { useRef } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function Plans() {
  const ref = useRef(null);
  const isInView = useInView(ref, { });

  const width = useWindowWidth();

  const [selectedPlan, setSelectedPlan] = useState<string>('Instagram')
  const [phonePakiet, setPhonePakiet] = useState<string>('mini')

  return (
    <motion.div 
    ref={ref}
    initial={{ opacity: 0, y: -50 }}   // start: niewidoczny i przesunięty 50px w lewo
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    className="flex flex-col items-center w-full bg-[#201B46]">
        <div 
        className="flex items-center justify-center text-2xl font-bold min-h-[100px] mt-[10px]">
            Wybierz plan
        </div>

        <div className="flex">
            <div className={`p-2 border border-pink-500 ${selectedPlan === 'Instagram' ? ('bg-pink-500') : (null)} rounded-t-lg cursor-pointer`} onClick={() => setSelectedPlan('Instagram')}><p>Cennik Instagram</p></div>
            <div className={`p-2 border border-blue-500 ${selectedPlan === 'Facebook' ? ('bg-blue-500') : (null)} rounded-t-lg cursor-pointer`} onClick={() => setSelectedPlan('Facebook')}><p>Cennik Facebook</p></div>
            <div className={`p-2 border border-purple-500 ${selectedPlan === 'Additional' ? ('bg-purple-500') : (null)} rounded-t-lg cursor-pointer`} onClick={() => setSelectedPlan('Additional')}><p>Dodatkowe usługi</p></div>
        </div>
        
        {width >= 900 ? (<div className={`w-full max-w-[900px] ${selectedPlan === 'Instagram' ? ('bg-pink-500') : selectedPlan === 'Facebook' ? ('bg-blue-500') : ('bg-purple-500') } p-5 rounded mb-[100px]`}>
            {
              //INSTAGRAM
              selectedPlan === 'Instagram' ? (
                <div>
                  <div className="bg-pink-600 p-5 rounded">
                    <div className="flex">
                      <p className="mr-[350px]">Pakiet</p>
                      <div className="flex justify-between  w-[320px]">
                        <p>Mini</p>
                        <p className="">Basic</p>
                        <p className="">Plus</p>
                      </div>
                    </div>

                    <div className="font-bold">
                      <div className="flex">
                        <p className="mr-[355px]">Cena</p>
                        <p>749zł</p>
                        <p className="ml-[90px]">1199zł</p>
                        <p className="ml-[80px]">1399zł</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Posty</p>
                    <p className="ml-[355px]">6 / miesiąc</p>
                    <p className="ml-[45px]">10 / miesiąc</p>
                    <p className="ml-[35px]">12 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Stories</p>
                    <p className="ml-[343px]">4 / miesiąc</p>
                    <p className="ml-[50px]">8 / miesiąc</p>
                    <p className="ml-[40px]">12 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Reels</p>
                    <p className="ml-[355px]">2 / miesiąc</p>
                    <p className="ml-[52px]">4 / miesiąc</p>
                    <p className="ml-[45px]">6 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Moderacja w wyznaczonych godzinach</p>
                    <p className="ml-[100px]">✔</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Raport miesięczny</p>
                    <p className="ml-[280px] text-white">✔</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Kampanie reklamowe (dodatkowy budżet)</p>
                    <p className="ml-[70px] text-white">✖</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  
                </div>
              ) : selectedPlan === 'Facebook' ? (
                //FACEBOOK

                <div>
                  <div className="bg-blue-600 p-5 rounded">
                    <div className="flex">
                      <p className="mr-[350px]">Pakiet</p>
                      <p>Mini</p>
                      <p className="ml-[100px]">Basic</p>
                      <p className="ml-[100px]">Plus</p>
                    </div>

                    <div className="font-bold">
                      <div className="flex">
                        <p className="mr-[355px]">Cena</p>
                        <p>749zł</p>
                        <p className="ml-[90px]">1199zł</p>
                        <p className="ml-[80px]">1399zł</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Posty</p>
                    <p className="ml-[355px]">6 / miesiąc</p>
                    <p className="ml-[45px]">10 / miesiąc</p>
                    <p className="ml-[35px]">12 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Stories</p>
                    <p className="ml-[343px]">4 / miesiąc</p>
                    <p className="ml-[50px]">8 / miesiąc</p>
                    <p className="ml-[40px]">12 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Reels</p>
                    <p className="ml-[355px]">2 / miesiąc</p>
                    <p className="ml-[52px]">4 / miesiąc</p>
                    <p className="ml-[45px]">6 / miesiąc</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Moderacja w wyznaczonych godzinach</p>
                    <p className="ml-[100px]">✔</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Raport miesięczny</p>
                    <p className="ml-[280px] text-white">✔</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Kampanie reklamowe (dodatkowy budżet)</p>
                    <p className="ml-[70px] text-white">✖</p>
                    <p className="ml-[130px]">✔</p>
                    <p className="ml-[120px]">✔</p>
                  </div>

                  
                </div>
              ) : (
                //ADDITIONAL
                <div>
                  <div className="bg-purple-600 p-5 rounded">

                    <div className="font-bold">
                      <div className="flex">
                        <p>Usługi dodatkowe</p>
                        <p className="ml-auto">Cena</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Pakiet na start - założenie kont na danych platformach</p>
                    <p className="font-bold ml-auto">50zł</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Łączenie pakietu - publikacja tych samych danych na facebooku i instagramie</p>
                    <p className="font-bold ml-auto">150zł</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Publikacja dwujęzyczna - publikacja materiałów również w wersji angielskiej</p>
                    <p className="font-bold ml-auto">200zł</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Pakiet reklamowy - połączenie z kontem reklamowym</p>
                    <p className="font-bold ml-auto">250zł</p>
                  </div>

                  <div className="flex p-5 border-b">
                    <p>Stworzenie strony internetowej</p>
                    <p className="font-bold ml-auto">Do uzgodnienia</p>
                  </div>

                  

                  

                  <div className="flex p-5 border-b">
                    <p>Życzenie klienta</p>
                    <p className="font-bold ml-auto">Do uzgodnienia</p>
                  </div>
                </div>
              )
            }
        </div>) : (

          <div className={`flex flex-col w-full mb-5 ${selectedPlan === 'Instagram' ? 'bg-pink-500' : selectedPlan === 'Facebook' ? 'bg-blue-500' : 'bg-purple-500'}`}>
            
            {selectedPlan !== 'Additional' ? 
            (
              <div className="flex justify-between w-full p-5">
                <p className="font-bold">Pakiet</p>
                <p onClick={() => setPhonePakiet('mini')} className={`${phonePakiet === 'mini' ? 'text-white font-bold' : 'text-gray-300'}`}>Mini</p>
                <p onClick={() => setPhonePakiet('basic')} className={`${phonePakiet === 'basic' ? 'text-white font-bold' : 'text-gray-300'}`}>Basic</p>
                <p onClick={() => setPhonePakiet('plus')} className={`${phonePakiet === 'plus' ? 'text-white font-bold' : 'text-gray-300'}`}>Plus</p>
                
              
              </div>
            ) : (
              <div className="flex justify-between w-full p-5">
                <p className="font-bold">Dodatkowe usługi</p>
              </div>
            )}
            
            {selectedPlan !== 'Additional' ? (
              <div>

                <div className={`flex ${selectedPlan === 'Instagram' ? 'bg-pink-600' : 'bg-blue-600'} p-5 rounded`}>
                  <p className="font-bold">Cena</p>
                  <p className="ml-auto">{phonePakiet === 'mini' ? '999zł' : phonePakiet === 'basic' ? '1499zł' : '1999zł'}</p>
                </div>

                <div className="flex p-5 rounded">
                  <p className="font-bold">Posty</p>
                  <p className="ml-auto">{phonePakiet === 'mini' ? '6/miesiąc' : phonePakiet === 'basic' ? '10/miesiąc' : '12/miesiąc'}</p>
                </div>

                <div className={`flex ${selectedPlan === 'Instagram' ? 'bg-pink-600' : 'bg-blue-600'} p-5 rounded`}>
                  <p className="font-bold">Stories(1-6 kafelków)</p>
                  <p className="ml-auto"><p className="ml-auto">{phonePakiet === 'mini' ? '4/miesiąc' : phonePakiet === 'basic' ? '8/miesiąc' : '12/miesiąc'}</p></p>
                </div>

                <div className="flex p-5 rounded">
                  <p className="font-bold">Reels</p>
                  <p className="ml-auto"><p className="ml-auto">{phonePakiet === 'mini' ? '2/miesiąc' : phonePakiet === 'basic' ? '4/miesiąc' : '6/miesiąc'}</p></p>
                </div>

                <div className={`flex ${selectedPlan === 'Instagram' ? 'bg-pink-600' : 'bg-blue-600'} p-5 rounded`}>
                  <p className="font-bold mr-[30px]">Moderacja w wyznaczonych godzinach</p>
                  <p className="ml-auto flex justify-center items-center">✔</p>
                </div>

                <div className="flex p-5 rounded">
                  <p className="font-bold mr-[10px]">Raport miesięczny</p>
                  <p className="ml-auto flex justify-center items-center">✔</p>
                </div>

                <div className={`flex ${selectedPlan === 'Instagram' ? 'bg-pink-600' : 'bg-blue-600'} p-5 rounded`}>
                  <p className="font-bold mr-[30px]">Kampanie reklamowe (dodatkowy budżet)</p>
                  <p className="ml-auto flex justify-center items-center">{phonePakiet === 'mini' ? '✖' : '✔'}</p>
                </div>

              </div>
            ) : ( 
              <div>
                <div className={`flex bg-purple-600 p-5 rounded`}>
                  <p className="mr-[30px]">Pakiet na start - założenie konta na danej platformie</p>
                  <p className="ml-auto font-bold">50zł</p>
                </div>

                <div className={`flex bg-purple-500 p-5 rounded`}>
                  <p className="mr-[30px]">Pakiet reklamowy - połączenie z kontem reklamowym</p>
                  <p className="ml-auto font-bold">250zł</p>
                </div>

                <div className={`flex bg-purple-600 p-5 rounded`}>
                  <p className="mr-[30px]">Łączenie pakietu - publikacja tych samych danych</p>
                  <p className="ml-auto font-bold">200zł</p>
                </div>

                <div className={`flex bg-purple-500 p-5 rounded`}>
                  <p className="mr-[30px]">Publikacja dwujęzyczna - publikacja materiałów równiez w wersji angielskiej</p>
                  <p className="ml-auto font-bold">300zł</p>
                </div>

                <div className={`flex bg-purple-600 p-5 rounded`}>
                  <p className="mr-[30px]">Życzenie klienta</p>
                  <p className="ml-auto font-bold">Do uzgodnienia</p>
                </div>
              </div>
            )}
            
          
          </div>
        
        )}
        

    </motion.div>
  )
}

export default Plans
