import { useState } from 'react'
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';

function SecondFooter() {

  return (
    <div className='flex bg-[#a9a9a9] p-8'>
      <div className='flex w-1/5 p-2'>
        <p className='ml-2 text-black text-3xl font-bold mt-1'>FitPlan</p>
      </div>

      <div className='flex w-1/2 p-2'>

      </div>

      <div className='flex flex-col w-1/5 p-2'>
        <p className='text-black font-bold text-2xl'>Assistance</p>
        <p className='text-black text-2xl'>FAQs</p>
        <p className='text-black text-2xl'>Support</p>
        <p className='text-black text-2xl'>Guides</p>
        <p className='text-black text-2xl'>Contact Us</p>
      </div>
    </div>
  )
}

export default SecondFooter
