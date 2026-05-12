"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Assets
import Image1 from "@/assets/LegacyMaking/LM1.webp";
import Image2 from "@/assets/LegacyMaking/LM2.webp";
import Image3 from "@/assets/LegacyMaking/LM3.webp";

// CSS
import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    image: Image1,
    title: "Pioneers",
    description: "We’re dedicated to creating the industry narrative that others follow 3 years from now. We paved the path for creative SEO, multi-channel search with Digital PR, and Social Search and we will continue to do it.<br/><br/>We’re on a mission to be the first search-first agency to win a Cannes Lion disrupting the status quo.",
    bg: "bg-black",
    text: "text-white",
    initialRotate: 4,
  },
  {
    image: Image2,
    title: "Award Winning",
    description: "A roll top bath full of 79 awards. Voted The Drum's best agency outside of London. We are official judges for industry awards including Global Search Awards and Global Content Marketing Awards.",
    bg: "bg-[#b2f6e3]", // Mint
    text: "text-gray-900",
    initialRotate: 8,
  },
  {
    image: Image3,
    title: "Speed",
    description: "People ask us why we are called Rise at Seven? Ever heard the saying Early Bird catches the worm? Google is moving fast, but humans are moving faster. We chase consumers, not algorithms. We’ve created a service which takes ideas to result within 60 minutes.",
    bg: "bg-white",
    text: "text-gray-900",
    initialRotate: 12,
  },
];

export default function LegacyMaking() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Desktop: Smooth Staggered Exit while pinned
    mm.add("(min-width: 1024px)", () => {
      const cardsEl = gsap.utils.toArray(".stack-card");

      gsap.set(cardsEl, { transformOrigin: "center center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1, // Smoothly ties animation to scroll position
          onEnter: () => document.dispatchEvent(new CustomEvent('hide-header', { detail: true })),
          onLeave: () => document.dispatchEvent(new CustomEvent('hide-header', { detail: false })),
          onEnterBack: () => document.dispatchEvent(new CustomEvent('hide-header', { detail: true })),
          onLeaveBack: () => document.dispatchEvent(new CustomEvent('hide-header', { detail: false })),
        }
      });

      tl.to(cardsEl, {
        yPercent: -150,
        rotate: -50,
        stagger: 1,
        ease: "power2.inOut",
      });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full py-0">

      {/* ── MOBILE SECTION (Swiper + Red Mark Pagination) ── */}
      <div className="w-full py-10 px-2 md:px-7 lg:hidden">
        <div className="flex justify-center mb-6">
          <h2 className="text-gray-900 text-sm font-medium uppercase tracking-widest">
            Legacy In The Making
          </h2>
        </div>

        <Swiper
          modules={[Pagination]}
          spaceBetween={15}
          slidesPerView={1}
          loop={true}
          speed={700}
          pagination={{
            el: ".js-pagination-bullet",
            type: "progressbar",
          }}
          breakpoints={{
            640: { slidesPerView: 1.55 },
          }}
          className="w-full"
        >
          {cards.map((card, idx) => (
            <SwiperSlide key={idx} className="!h-auto">
              <div className={`${card.bg} ${card.text} rounded-3xl p-8 w-[360px] md:w-auto h-[560px] md:h-auto mx-auto flex flex-col items-center text-center aspect-square justify-center`}>
                <div className="rounded-2xl overflow-hidden w-full aspect-4/3 mb-6 relative">
                  <Image src={card.image} alt={card.title} fill className="object-cover" />
                </div>
                <h3 className="text-3xl font-medium mb-4">{card.title}</h3>
                <div
                  className="text-sm leading-normal opacity-90"
                  dangerouslySetInnerHTML={{ __html: card.description }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* This container holds the progress bar */}
        <div className="w-full mt-10 px-2">
          <div className="js-pagination-bullet !relative !h-[2px] !w-full !bg-black/10 rounded-full overflow-hidden"></div>
        </div>
      </div>

      {/* ── DESKTOP SECTION (Sticky Stack) ── */}
      <div
        ref={triggerRef}
        className="hidden lg:block relative"
        style={{ height: "300vh" }} // Provides the scroll "track" for the sticky effect
      >
        <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">

          <div className="absolute top-7 w-full flex justify-center">
            <h2 className="text-gray-900 text-lg font-medium tracking-tight">
              Legacy In The Making
            </h2>
          </div>

          <div className="relative w-[560px] h-[560px]">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`stack-card absolute inset-0 ${card.bg} ${card.text} rounded-[40px] p-14 flex flex-col items-center justify-center text-center shadow-2xl`}
                style={{
                  zIndex: cards.length - index,
                  transform: `rotate(${card.initialRotate}deg)`,
                  willChange: 'transform'
                }}
              >
                <div className="w-44 h-44 rounded-2xl overflow-hidden mb-10 relative">
                  <Image src={card.image} alt={card.title} fill className="object-cover" />
                </div>
                <h2 className="text-6xl font-medium tracking-tighter mb-6">
                  {card.title}
                </h2>
                <div
                  className="max-w-md text-base leading-relaxed opacity-90"
                  dangerouslySetInnerHTML={{ __html: card.description }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Progress bar track styling */
        .js-pagination-bullet {
          height: 2px !important;
          background-color: rgba(0, 0, 0, 0.1) !important;
        }

        /* Active progress "mark" styling */
        .js-pagination-bullet .swiper-pagination-progressbar-fill {
          background: #000000 !important;
          height: 100% !important;
        }
      `}</style>
    </section>
  );
}