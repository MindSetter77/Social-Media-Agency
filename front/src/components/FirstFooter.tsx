import { useState } from 'react'
import logo from '.././assets/logo.png';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { motion, useInView  } from "framer-motion";
import { useRef } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface FooterInterface {
  scrollToContact: () => void; 
}

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function FirstFooter({scrollToContact}: FooterInterface) {
  const ref = useRef(null);
  const isInView = useInView(ref, { });
  const width = useWindowWidth();
  const navigate = useNavigate();

  return (
    <motion.div 
    ref={ref}
    initial={{ opacity: 0, y: -20 }}   // start: niewidoczny i przesunięty 50px w lewo
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    className='flex flex-col p-4'>
      <div className={`flex  ${width > 821 ? 'w-[800px]' : 'w-full'}  ml-auto mr-auto`}>
        <div className={`flex flex-col items-center justify-center ${width < 812 ? 'w-1/2' : 'w-1/3 border-r'} `}>
          
          <p className='mb-2'>Menu</p>

          <div className='flex flex-col text-base'>
            <p className='ml-auto mr-auto cursor-pointer'>Home</p>
            <p className='ml-auto mr-auto cursor-pointer' onClick={() => navigate('/about')}>About</p>
            <p className='ml-auto mr-auto cursor-pointer' onClick={scrollToContact}>Contact</p>
            <p className='ml-auto mr-auto cursor-pointer' onClick={() => navigate('/portfolio')}>Portfolio</p>
          </div>
        </div>

        {width < 821 ? (null) : (
          <div className='flex flex-col w-1/3 items-center justify-center border-r'>
            <img src={logo} style={{width: '125px'}}/>
          </div>

        )}
        

        <div className={`flex flex-col ${width > 812 ? 'w-1/3' : 'w-1/2'} items-center justify-center `}>
          
          <p className='mb-2'>Kontakt</p>
          
          <div className='flex flex-col text-base'>
            <div className='ml-auto mr-auto'>
              <a
                href="https://www.instagram.com/socialrunnerspl" // <-- podmień na swój link
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon style={{ color: 'white' }} />
              </a>

              <a
                href="https://www.instagram.com/socialrunnerspl" // <-- podmień na swój link
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon style={{ color: 'white' }} />
              </a>
            </div>
            <p className='ml-auto mr-auto'></p>
            <p className='ml-auto mr-auto'>+48 502 466 888</p>
            <p className='ml-auto mr-auto'>socialrunnerspl@gmail.com</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default FirstFooter
