import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css' // Upewnij się, że masz Tailwindowe @tailwind w tym pliku
import Navbar from './components/Navbar'
import HomePage from './components/HomePage'
import SecondSection from './components/SecondSection'
import CommunitySection from './components/CommunitySection'
import Plans from './components/Plans'
import FirstFooter from './components/FirstFooter'
import SecondFooter from './components/SecondFooter'
import { Routes, Route } from 'react-router-dom';
import WhyUs from './components/WhyUs'
import ContactUs from './components/ContactUs'
import { useRef } from 'react';
import About from './components/About'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Portfolio from './components/Portfolio'


function App() {


  const contactRef = useRef<HTMLDivElement | null>(null);

  const plansRef = useRef<HTMLDivElement | null>(null);

  const location = useLocation();

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPlans = () => {
    plansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (location.state?.scrollTo === "contact") {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    } else if (location.state?.scrollTo === "plans") {
      plansRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <div>
      {/*<Navbar /> */}
      <Routes>
        <Route path="/" element={
          <div className="flex flex-col text-xl overflow-x-hidden w-screen text-white">

            <div style={{}}>
              <HomePage scrollToContact={scrollToContact} scrollToPlans={scrollToPlans} />
            </div>
            <SecondSection />
            <WhyUs />

            <div ref={plansRef}>
              <Plans scrollToContact={scrollToContact}/>
            </div>

            <div ref={contactRef}>
              <ContactUs />
            </div>

            <CommunitySection />
            <FirstFooter scrollToContact={scrollToContact} />


          </div>
        } />

        <Route path="/about" element={
          <div>
            <About />
            <FirstFooter scrollToContact={scrollToContact} />
          </div>

        } />

        <Route path="/portfolio" element={
          <div>
            <Portfolio />
            <FirstFooter scrollToContact={scrollToContact} />
          </div>
        } />
      </Routes>
    </div>

  );
}

export default App
