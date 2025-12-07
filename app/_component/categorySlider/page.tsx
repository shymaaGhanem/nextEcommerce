"use client"
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import { Category } from '@/app/interface/product.interface';
import {Autoplay} from 'swiper/modules';
import Image from 'next/image';
import { Icategory } from '@/app/interface/category.interface';

export default  function CategorySlider({category}:{category:Icategory[]}) {


  return (
    <>
    <h2 className='text-3xl py-3'>Pupaler Categories....</h2>
        <Swiper
      spaceBetween={0}
      slidesPerView={6}
       modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
        {category.map((category:Icategory)=>{
            return   <SwiperSlide>
                <Image width={200} height={2000} src={category.image} className='h-[200px] w-full' alt='...'/>
                <h4>{category.name}</h4>
            </SwiperSlide>
        })}
     
  
      ...
    </Swiper>
    </>
  )
}
