"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Clock } from 'lucide-react';

// Replace these with your actual asset paths
import headerIconImg from '@/assets/worknew/work.webp';
import w1 from '@/assets/worknew/w1.webp';
import w2 from '@/assets/worknew/w2.webp';
import w3 from '@/assets/worknew/w3.webp';

const WhatsNew = () => {
  const cursorRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 1. Cursor and Mask Movement logic
  useEffect(() => {
    const moveCursor = (e) => {
      const { clientX: x, clientY: y } = e;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${hoveredIndex !== null ? 1 : 0})`;
      }

      const activeCard = document.querySelector(`.card-${hoveredIndex}`);
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        const localX = x - rect.left;
        const localY = y - rect.top;
        activeCard.style.setProperty('--mouse-x', `${localX}px`);
        activeCard.style.setProperty('--mouse-y', `${localY}px`);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [hoveredIndex]);

  // 2. Scroll Progress Calculation logic
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const totalScrollable = scrollWidth - clientWidth;
      const progress = (scrollLeft / totalScrollable) * 100;
      setScrollProgress(progress);
    }
  };

  const newsCards = [{ id: 2, image: w1, author: "Ray Saddiq", avatar: "https://i.pravatar.cc/100?u=3", readTime: "3 mins", title: "Rise at Seven Appoints Hollie Lovell as Operations Lead" },
  { id: 0, image: w2, author: "Ray Saddiq", avatar: "https://i.pravatar.cc/100?u=1", readTime: "2 mins", title: "Rise at Seven Exits Sheffield and Triples Manchester as new HQ as they go for global expansion" },
  { id: 1, image: w3, author: "Carrie Rose", avatar: "https://i.pravatar.cc/100?u=2", readTime: "2 mins", title: "Ryan McNamara Is Now Rise at Seven's Global Director" },

  ];

  return (
    <section className="relative w-full bg-transparent py-7 lg:py-20 overflow-hidden">

      {/* GREEN CIRCLE CURSOR */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[100] pointer-events-none size-24 rounded-full bg-[#a1f3d3] hidden lg:flex items-center justify-center opacity-0 transition-opacity duration-300 ease-out"
        style={{ opacity: hoveredIndex !== null ? 1 : 0 }}
      >
        <ArrowUpRight className="size-10 text-black" />
      </div>

      <div className="px-2 lg:px-5">
        {/* HEADER SECTION - Flex for Top Right placement on Large */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between border-b border-gray-300 pb-10 mb-12 gap-6">
          <h2 className="text-[3.5rem] lg:text-[100px] font-bold tracking-tighter flex items-center flex-wrap leading-[0.9] text-black">
            What's
            <span className="inline-block relative w-12 h-12 md:w-20 md:h-22 mx-4 rounded-2xl overflow-hidden">
              <Image src={headerIconImg} alt="icon" fill className="object-cover" />
            </span>
            New
          </h2>

          {/* DESKTOP BUTTON (Hidden on Mobile/Medium) */}
          <div className="hidden lg:block">
            <ActionButton text="Explore More Thoughts" />
          </div>
        </div>

        {/* CARDS CONTAINER */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto lg:grid lg:grid-cols-3 gap-8 scrollbar-hide snap-x snap-mandatory"
        >
          {newsCards.map((card, i) => (
            <article
              key={card.id}
              className={`group cursor-none flex flex-col min-w-[85vw] lg:min-w-full snap-start card-${i}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ '--mouse-x': '50%', '--mouse-y': '50%' }}
            >
              {/* IMAGE CONTAINER */}
              <div className="relative aspect-[2.8/3] w-full overflow-hidden rounded-[32px] mb-6 bg-gray-300">
                <Image src={card.image} alt="news" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />

                <div
                  className={`absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 rounded-full transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] z-10 pointer-events-none
                    ${hoveredIndex === i ? "w-[300%] h-[300%]" : "w-0 h-0"}`}
                  style={{
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    maskImage: `radial-gradient(circle 120px at var(--mouse-x) var(--mouse-y), transparent 0%, black 100%)`,
                    WebkitMaskImage: `radial-gradient(circle 120px at var(--mouse-x) var(--mouse-y), transparent 0%, black 100%)`,
                  }}
                />
              </div>

              {/* CARD INFO */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-100 shadow-sm">
                  <Image src={card.avatar} alt="avatar" width={20} height={20} className="rounded-full" unoptimized />
                  <span className="text-xs font-bold text-[#6a6a6a]">{card.author}</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-100 shadow-sm">
                  <Clock size={14} className="text-gray-400" />
                  <span className="text-xs font-bold text-[#6a6a6a]">{card.readTime}</span>
                </div>
              </div>

              <h3 className="text-2xl lg:text-[2rem] font-bold leading-tight tracking-tighter text-black">
                {card.title}
              </h3>
            </article>
          ))}
        </div>

        {/* SCROLL BAR SECTION */}
        <div className="mt-12 flex flex-col items-center gap-8">
          <div className="w-full h-[2px] bg-gray-200 relative rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-black transition-all duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* MOBILE/MEDIUM BUTTON (Hidden on Large) - Full Width */}
          <div className="w-full lg:hidden">
            <ActionButton text="Explore More Thoughts" full />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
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

export default WhatsNew;