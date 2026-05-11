import React from 'react';
import Image from 'next/image';
import drivingImg from '@/assets/Driving.webp';
// Import React Icon
import { HiOutlineArrowUpRight } from "react-icons/hi2";

/**
 * DrivingDemand Component
 * * A high-end agency section featuring a split layout:
 * - Desktop: Left (Description), Right (Heading + Buttons)
 * - Mobile: Heading (Top), Description (Middle), Buttons (Bottom)
 * * Features "Pixel-Perfect" matching for the Rise at Seven aesthetic.
 */
const DrivingDemand = () => {
  return (
    <section className="w-full bg-transparent py-12 xl:py-24 font-sans selection:bg-black selection:text-white">
      <div className="w-full px-2 md:px-5">
        
        {/* Main Wrapper: flex-col-reverse for mobile stacking order */}
        <div className="w-full flex justify-between items-start flex-col-reverse md:flex-row gap-x-5 gap-y-8 md:gap-y-5">
          
          {/* --- LEFT COLUMN (Desktop) / BOTTOM AREA (Mobile) --- */}
          <div className="w-full mb-1 md:mt-2 md:mb-0  xl:max-w-xl 3xl:max-w-2xl 4xl:max-w-3xl">
            <div className="text-balance text-left text-gray-900 text-lg/tight lg:text-lg/tight xl:text-2xl/none 4xl:text-3xl/none font-medium tracking-tight">
              A global team of search-first content marketers engineering semantic relevancy & category signals for both the internet and people
            </div>
            
            {/* Mobile/Medium-Only Buttons (Positioned under description on mobile) */}
            <div className="flex flex-wrap gap-4 w-full text-center mt-8 lg:hidden">
              <ActionButton text="Our Story" primary />
              <ActionButton text="Our Services" />
            </div>
          </div>

          {/* --- RIGHT COLUMN (Desktop) / TOP AREA (Mobile) --- */}
          <div className="w-full grid max-w-[24rem] md:max-w-[40rem] xl:max-w-xl 2xl:max-w-[42rem] 3xl:max-w-[52rem] 4xl:max-w-5xl gap-y-3 md:gap-y-7">
            
            {/* Heading with Inline Image */}
            <h2 className="text-balance flex flex-wrap text-left text-gray-900 text-5xl/none lg:text-6xl/none xl:text-7xl/0.9 3xl:text-[5.5rem]/0.9 4xl:text-8xl/0.9 font-medium tracking-tight">
              <span className="flex flex-wrap items-center">
                <span className="mr-3">Driving</span>
                <span className="mr-3">Demand</span>
                <span className="mr-3">&</span>
                <span className="mr-3">Discovery</span>
                
                {/* Rounded Image Wrapper */}
                <span className="inline-flex shrink-0 bg-black/5 overflow-hidden rounded-[15%] w-[60px] h-[60px] md:w-[68px] md:h-[68px] relative align-middle">
                  <Image
                    src={drivingImg}
                    alt="Agency Discovery"
                    fill
                    className="object-cover"
                    priority
                  />
                </span>
              </span>
            </h2>

            {/* Large-Device-Only Buttons */}
            <div className="hidden lg:flex flex-wrap gap-4">
              <ActionButton text="Our Story" primary />
              <ActionButton text="Our Services" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/**
 * Sub-component for the animated buttons
 */
const ActionButton = ({ text, primary = false }) => {
  // w-full for mobile/medium, lg:w-auto for large screens
  const baseStyles = "group relative inline-flex shrink-0 justify-center items-center gap-x-2 px-6 py-3 rounded-3xl text-base font-medium transition-all duration-300 overflow-hidden border border-transparent cursor-pointer focus:outline-none w-full lg:w-auto";
  const themeStyles = primary 
    ? "bg-white text-gray-900 hover:rounded-xl shadow-sm ring-1 ring-black/5" 
    : "bg-transparent text-gray-900 hover:opacity-60";

  return (
    <a href="#" className={`${baseStyles} ${themeStyles}`}>
      <div className="relative overflow-hidden h-6 flex flex-col justify-start">
        {/* Animated Text Container */}
        <div className="flex items-center gap-x-2 transition-transform duration-300 group-hover:-translate-y-7">
          <span>{text}</span>
          <span className="text-sm"><HiOutlineArrowUpRight /></span>
        </div>
        <div className="flex items-center gap-x-2 transition-transform duration-300 translate-y-1 group-hover:-translate-y-6">
          <span>{text}</span>
          <span className="text-sm"><HiOutlineArrowUpRight /></span>
        </div>
      </div>
    </a>
  );
};

export default DrivingDemand;