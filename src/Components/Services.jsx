import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from "lucide-react";

// Images
import ourServicesImg from '@/assets/services/ourservices.webp'; 
import serviceImg1 from '@/assets/services/ourservices1.webp';
import serviceImg2 from '@/assets/services/ourservices2.webp';
import serviceImg3 from '@/assets/services/ourservices3.webp';
import serviceImg4 from '@/assets/services/ourservices4.webp';
import serviceImg5 from '@/assets/services/ourservices5.webp';
import serviceImg6 from '@/assets/services/ourservices6.webp';

const Services = () => {
  const services = [
    { title: "Digital PR", img: serviceImg1 },
    { title: "Organic Social & Content", img: serviceImg4 },
    { title: "Search & Growth Strategy", img: serviceImg2 },
    { title: "Content Experience", img: serviceImg5 },
    { title: "Data & Insights", img: serviceImg3 },
    { title: "Onsite SEO", img: serviceImg6 },
  ];

  const leftServices = services.slice(0, 3);
  const rightServices = services.slice(3);

  return (
    <section className="w-full bg-transparent pt-7 md:pt-0 selection:bg-black selection:text-white">
      <div className="px-4 md:px-5">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="flex items-center flex-wrap text-[4rem] md:text-7xl lg:text-8xl font-semibold tracking-tighter text-gray-900 leading-none">
            Our
            <span className="inline-block relative w-12 h-12 md:w-20 md:h-22 mx-3 md:mx-5 rounded-xl md:rounded-2xl overflow-hidden align-middle -mt-1">
              <Image src={ourServicesImg} alt="" fill className="object-cover" />
            </span>
            Services
          </h2>

          {/* DESKTOP BUTTON */}
          <div className="hidden md:block">
            <ActionButton text="View All Services" />
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full mb-4 lg:mb-12"></div>

        {/* ================= MOBILE & TABLET ================= */}
        <div className="lg:hidden flex flex-col">
          {services.map((service, i) => (
            <div key={i} className="flex items-center gap-4 py-2 border-b border-gray-300">
              
              {/* LEFT IMAGE */}
              <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <Image src={service.img} alt={service.title} fill className="object-cover" />
              </div>

              {/* TEXT (ALWAYS BLACK) */}
              <h3 className="text-xl sm:text-2xl font-medium text-black tracking-tight">
                {service.title}
              </h3>
            </div>
          ))}

          {/* MOBILE BUTTON (BOTTOM) */}
          <div className="mt-6">
            <ActionButton text="View All Services" full />
          </div>
        </div>

        {/* ================= DESKTOP (UNCHANGED) ================= */}
        <div className="hidden lg:grid grid-cols-2 gap-x-24 xl:gap-x-32">
          
          <div className="flex flex-col">
            {leftServices.map((service, index) => (
              <ServiceItem key={index} title={service.title} bgImg={service.img} />
            ))}
          </div>

          <div className="flex flex-col">
            {rightServices.map((service, index) => (
              <ServiceItem key={index} title={service.title} bgImg={service.img} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

const ServiceItem = ({ title, bgImg }) => {
  return (
    <div className="group relative w-full border-b border-gray-300 mb-8 pb-6 cursor-pointer overflow-hidden transition-all duration-500">
      
      {/* DESKTOP HOVER ONLY */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full overflow-hidden scale-95 group-hover:scale-100">
        <Image src={bgImg} alt={title} fill className="object-cover brightness-[0.6]" />
      </div>

      <div className="relative z-10 flex items-center top-3 justify-between transition-all duration-500 group-hover:px-8 text-black group-hover:text-white">
        
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 order-first">
          <ArrowUpRight className="w-8 h-8 md:w-16 md:h-16" />
        </div>

        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight flex-grow m-5 group-hover:pl-4 transition-all duration-500">
          {title}
        </h3>
        
        <div className="w-10 group-hover:hidden md:block hidden"></div>
      </div>
    </div>
  );
};

/* BUTTON (REUSABLE COMPONENT) */
const ActionButton = ({ text, full = false }) => {
  return (
    <a
      href="#"
      className={`group ${full ? "w-full flex justify-center" : "inline-flex"} items-center gap-x-2 px-8 py-4 rounded-full text-sm font-bold bg-white hover:rounded-xl hover:bg-gray-200 text-black transition-all duration-300 overflow-hidden uppercase tracking-tighter border border-gray-100 shadow-sm`}
    >
      <div className="relative overflow-hidden h-5 flex flex-col justify-start">
        <div className="flex items-center gap-x-2 transition-transform duration-300 group-hover:-translate-y-6">
          <span>{text}</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>

        <div className="flex items-center gap-x-2 transition-transform duration-300 translate-y-1 group-hover:-translate-y-5">
          <span>{text}</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </a>
  );
};

export default Services;