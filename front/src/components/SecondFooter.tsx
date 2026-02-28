import React from 'react'

function SecondFooter() {
  return (
    <div className='bg-[#0f0f12] text-gray-400 py-6 border-t border-white/5'>
      {/* 
        Note: The original content of this footer (FitPlan, Assistance, etc.) 
        seemed disconnected from the main "Social Runners" brand. 
        I have retained the structure but styled it to match the dark theme.
        If this is legacy, it might be better to remove it, but I will keep it consistent for now.
      */}
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-bold text-xl text-white tracking-tight">
          FitPlan
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <span className="cursor-pointer hover:text-white transition-colors">Assistance</span>
          <span className="cursor-pointer hover:text-white transition-colors">FAQs</span>
          <span className="cursor-pointer hover:text-white transition-colors">Support</span>
          <span className="cursor-pointer hover:text-white transition-colors">Guides</span>
          <span className="cursor-pointer hover:text-white transition-colors">Contact Us</span>
        </div>
      </div>
    </div>
  )
}

export default SecondFooter
