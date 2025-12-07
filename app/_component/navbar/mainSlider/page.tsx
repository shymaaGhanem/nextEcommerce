"use client"
import Image from 'next/image';
import img1 from '../../../../public/images/grocery-banner-2.jpeg';
import img2 from '../../../../public/images/grocery-banner.png';
import img3 from '../../../../public/images/slider-image-1.jpeg';
import img4 from '../../../../public/images/slider-2.jpeg';
import img5 from '../../../../public/images/slider-image-3.jpeg';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Autoplay} from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';

export default function MainSlider() {
  return (
    <div className="flex flex-wrap">
        <div className="w-3/4">
         <Swiper
      spaceBetween={50}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
      <SwiperSlide>
           <Image src={img3} width={300} height={300} className='h-[400px] w-full' alt='slide1'/>
      </SwiperSlide>
      <SwiperSlide>
           <Image src={img4} width={300} height={300} className='h-[400px] w-full' alt='slide1'/>
      </SwiperSlide>
      <SwiperSlide>
           <Image src={img5} width={300} height={300} className='h-[400px] w-full' alt='slide1'/>
      </SwiperSlide>
     

    </Swiper>
        </div>
        <div className="w-1/4">
           <Image src={img1} width={300} height={300} className='h-[200px] w-full' alt='slide1'/>
           <Image src={img2} width={300} height={300} className='h-[200px] w-full' alt='slide1'/>
        </div>
    </div>
  )
}
