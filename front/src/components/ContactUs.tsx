import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";


function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function ContactUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, {});

  const width = useWindowWidth();

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {

    const { name, company, phone, email, message } = formData;

    if (!name || !company || !phone || !email || !message) {
        alert("Proszę uzupełnić wszystkie pola.");
        return;
    }

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: `Firma: ${formData.company}\nTelefon: ${formData.phone}\n\nWiadomość:\n${formData.message}`,
        }),
      });

      const result = await response.json();
      alert(result.message || "Wiadomość wysłana!");

      setFormData({
        name: "",
        company: "",
        phone: "",
        email: "",
        message: "",
      });


    } catch (error) {
      console.error("Błąd:", error);
      alert("Wystąpił błąd przy wysyłaniu wiadomości.");
    }
  };

  const bgColor = "rgba(212, 212, 212, 0.4)";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
      className="flex bg-gradient-to-r from-[#296DF4] to-[#4EFF98] p-10"
    >
      <div className="flex flex-col ml-auto mr-auto items-center relative w-[650px]">
        <p className="text-4xl font-bold">Kontakt</p>
        <p className="text-2xl mb-10">Masz pytanie lub chcesz współpracować? Napisz do nas!</p>

        <div className={`p-[3px] border-t-0 rounded-lg  ml-auto mr-auto`} style={{ backgroundColor: bgColor }}>
          <div className={`flex flex-col ${width > 613 ? 'h-[380px]' : 'h-[550px]'}  p-4 rounded-lg shadow-lg`}>
            <p className="mb-[10px] font-bold text-2xl ml-auto mr-auto text-white">
              Porozmawiajmy o twojej marce
            </p>
            
            <div className={`flex ${width > 613 ? '' : 'flex-col'} gap-x-4 mt-[10px]`}>
              <input
                name="name"
                type="text"
                placeholder="Imię i nazwisko"
                value={formData.name}
                onChange={handleChange}
                className="w-full text-white px-4 py-2 border placeholder:text-gray-200 border-transparent rounded-lg bg-[#6392B0] shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition"

              />

              <input
                name="company"
                type="text"
                placeholder="Reprezentowana firma"
                value={formData.company}
                onChange={handleChange}
                className={`w-full ${width > 613 ? '' : 'mt-3'}  text-white px-4 py-2 border placeholder:text-gray-200 border-transparent rounded-lg bg-[#6392B0] shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition`}
              />
            </div>

            <div className={`flex ${width > 613 ? '' : 'flex-col'} gap-x-4 mt-[10px]`}>
              <input
                name="phone"
                type="text"
                placeholder="Numer telefonu"
                value={formData.phone}
                onChange={handleChange}
                className="w-full text-white px-4 py-2 border placeholder:text-gray-200 border-transparent rounded-lg bg-[#6392B0] shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
              />

              <input
                name="email"
                type="email"
                placeholder="Adres email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full ${width > 613 ? '' : 'mt-3'} text-white px-4 py-2 border placeholder:text-gray-200 border-transparent rounded-lg bg-[#6392B0] shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition`}
              />
            </div>

            <textarea
              name="message"
              placeholder="Twoja wiadomość"
              value={formData.message}
              onChange={handleChange}
              className="w-full h-[150px] mt-[10px] text-white px-4 py-2 border placeholder:text-gray-200 border-transparent rounded-lg bg-[#6392B0] shadow-md focus:outline-none focus:ring-2 focus:ring-pink-500 transition"
            />

            <button
              onClick={handleSubmit}
              className="flex justify-center mt-[15px] ml-auto mr-auto w-1/4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg cursor-pointer select-none hover:from-pink-500 hover:to-purple-500 transition"
            >
              Wyślij
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ContactUs;
