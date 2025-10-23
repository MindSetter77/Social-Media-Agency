import React from "react"
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { motion, useInView  } from "framer-motion";
import { useRef } from "react";

function CommunitySection() {

  const ref = useRef(null);
  const isInView = useInView(ref, { });


  return (
    <motion.div 
    ref={ref}
    initial={{ opacity: 0, x: +50 }}   // start: niewidoczny i przesunięty 50px w lewo
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    className="flex flex-col h-300 bg-[#a9a9a9] text-black p-16 items-center border-t border-gray-300">
      <p className="font-bold text-xl">Join out fitness community and connect with thousands of users</p>

      <div className="flex w-full ">

        <div className=" w-1/4 mt-10">
        <FormatQuoteIcon style={{fontSize: 50}}/>
        <div className="min-h-[60px]">
            <p className="text-2xl">I gained strength and confidence.</p>
        </div>
        <div className="flex">
            <div className="border w-10 h-10 rounded-full mt-10"></div>
            
            <div className="mt-10 ml-2">
                <p className="">Emily R.</p>
                <p className="text-xs">Fitness Enthusiast</p>
            </div>
            
            
            
        </div>
      </div>

      <div className=" w-1/4 mt-10">
        <FormatQuoteIcon style={{fontSize: 50}}/>
        <div className="min-h-[60px]">
            <p className="text-2xl">This program changed my life!</p>
        </div>
        
        <div className="flex">
            <div className="border w-10 h-10 rounded-full mt-10"></div>
            
            <div className="mt-10 ml-2">
                <p className="">Michael T.</p>
                <p className="text-xs">Personal Trainer</p>
            </div>
            
            
            
        </div>
      </div>

      <div className=" w-1/4 mt-10">
        <FormatQuoteIcon style={{fontSize: 50}}/>
        <div className="min-h-[60px]">
            <p className="text-2xl">I gained strength and confidence.</p>
        </div>
        <div className="flex">
            <div className="border w-10 h-10 rounded-full mt-10"></div>
            
            <div className="mt-10 ml-2">
                <p className="">Sarah P.</p>
                <p className="text-xs">Yoga Instructor</p>
            </div>
            
            
            
        </div>
      </div>

      <div className=" w-1/4 mt-10">
        <FormatQuoteIcon style={{fontSize: 50}}/>
        <div className="min-h-[60px]">
            <p className="text-2xl">I feel stronger and healthier every day!</p>
        </div>
        
        <div className="flex">
            <div className="border w-10 h-10 rounded-full mt-10"></div>
            
            <div className="mt-10 ml-2">
                <p className="">David L.</p>
                <p className="text-xs">Software Developer</p>
            </div>
            
            
            
        </div>
      </div>

      </div>

    </motion.div>
  )
}

export default CommunitySection
