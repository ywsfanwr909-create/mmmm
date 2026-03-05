import React from 'react'
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import slide1   from "../../assets/images/avatar-1.jpg";
import slide2   from "../../assets/images/avatar-2.jpg";
import slide3   from "../../assets/images/avatar-3.jpg";
import Image from 'next/image';

const basicSwiperOption ={
    pagination :{
        clickable : true ,
        bulletClass:'swiper-pagination-bullet !size-4 border-2' ,
        bulletActiveClass:'swiper-pagination-bullet-active !bg-red-500 border-white'
    },
    
    modules:[Pagination ,Autoplay] ,
    spaceBetween : 50 ,
    slidesPerView :1 ,
    autoplay :{
        delay: 2500,
        disableOnInteraction: false,
        },
};


const images = [
    {path : slide1.src ,name : "slide 1"},
    {path : slide2.src ,name : "slide 2"},
    {path : slide3.src ,name : "slide 3"},
]

export default function MainSlider() {
return (
    <section>
        <div className="container">
            <Swiper   {...basicSwiperOption}>
        {
            images.map((slide ) =>  ( 
                <SwiperSlide key={slide.path}>
                    <Image src={slide.path} alt={slide.name}  width={1920} height={600} className='w-full  h-96 object-cover' />
                </SwiperSlide>
            )
        )
        }        
        </Swiper>   
        </div>
    </section>
)
}

