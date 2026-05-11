"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';

// Importing your local assets
import img1 from '@/assets/brands/2.1.webp';
import img2 from '@/assets/brands/2.2.webp';
import img3 from '@/assets/brands/2.3.webp';
import img4 from '@/assets/brands/2.4.webp';
import img5 from '@/assets/brands/2.5.webp';
import img6 from '@/assets/brands/2.6.png';
import img7 from '@/assets/brands/2.7.webp';
import img8 from '@/assets/brands/2.8.png';
import img9 from '@/assets/brands/2.9.png';
import img10 from '@/assets/brands/2.10.webp';
import img11 from '@/assets/brands/2.11.png';
import img12 from '@/assets/brands/2.12.webp';

const BrandMarquee = () => {
    const logos = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11,img12];

    return (
        <div className="w-full px-2 md:px-5 bg-transparent py-8 lg:py-12">
            <div className="grid grid-cols-20 w-full gap-y-2 items-center">
                
                {/* Left Label */}
                <div className="col-span-20 md:col-span-4 lg:col-span-3 xl:col-span-2 flex items-center">
                    <h2 className="text-grey-900 text-sm font-medium tracking-tight sm:max-w-32 text-balance text-black">
                        The agency behind ...
                    </h2>
                </div>

                {/* Carousel Area */}
                <div className="relative w-full col-span-20 md:col-span-16 lg:col-span-17 xl:col-span-18">
                    <div className="w-full relative overflow-hidden">
                        
                        <Swiper
                            modules={[Autoplay]}
                            loop={true}
                            slidesPerView={3}
                            spaceBetween={30}
                            speed={5000} 
                            autoplay={{
                                delay: 0,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{
                                640: { slidesPerView: 4 },
                                1024: { slidesPerView: 6 },
                            }}
                            /* Added flex alignment to the swiper wrapper via className */
                            className="swiper-linear-behavior items-center"
                        >
                            {logos.map((logo, index) => (
                                <SwiperSlide key={index} className="flex items-center justify-center">
                                    {/* Set a fixed height (h-12 or h-10) to keep them in a straight line */}
                                    <div className="w-24 h-12 flex items-center justify-center grayscale opacity-100 transition-opacity">
                                        <img 
                                            src={logo.src || logo} 
                                            alt="brand logo"
                                            className="max-w-full max-h-full object-contain"
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Visual Edge Fades */}
                        <div className="absolute inset-y-0 left-0 w-30 bg-gradient-to-r from-[#efeeec] to-transparent z-10 pointer-events-none" />
                        <div className="absolute inset-y-0 right-0 w-30 bg-gradient-to-l from-[#efeeec] to-transparent z-10 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandMarquee;