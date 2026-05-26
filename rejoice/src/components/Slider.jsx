import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

import '../App.css';

// import required modules
import { FreeMode, Pagination } from 'swiper/modules';

export default function Slider() {
  return (
    <>
      <Swiper
          slidesPerView={4}
          spaceBetween={20} 
          loop={true} 
          loopAdditionalSlides={3} 
          freeMode={true} 
          modules={[FreeMode]} 
          className="mySwiper"
      >
        <SwiperSlide className='slide '> 
            <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/App+cover.jpeg" alt="TOBO Project" />
        </SwiperSlide>
        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Smart-Tourism-mobile.png" alt="Smart Tourism" />
        </SwiperSlide>
        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Ocena-Exchnage-m.png" alt="Ocena Exchange" />
        </SwiperSlide>

        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Niku.png" alt="Niku App" />
        </SwiperSlide>
      
        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Thaicoi-mobile.png" alt="Thai Coin" />
        </SwiperSlide >
        
        <SwiperSlide className='slide'> 
            <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/OC+wallet-mobileview.png" alt="OC Wallet" />
        </SwiperSlide>
        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/DRagonvale-mobile.png" alt="Dragon Vale" />
        </SwiperSlide>
        <SwiperSlide className='slide'>
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Twitterbot-dashboard.png" alt="Twitter Bot" />
        </SwiperSlide>
        <SwiperSlide className='slide'> 
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/JwellerySales.png" alt="Jewellery ERP" />
        </SwiperSlide>
      
        <SwiperSlide className='slide'> 
        <img src="https://ocenasmartsolutions.s3.us-east-1.amazonaws.com/portfolio/Uniportal-mobile.png" alt="Uniportal" />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
