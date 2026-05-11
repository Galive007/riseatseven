"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import img1 from "@/assets/i1.webp";
import img2 from "@/assets/i2.webp";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function InfiniteMarquee() {
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!slider || !container || !cursor) return;

    // 1. CURSOR MOVEMENT LOGIC
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out",
      });
    };

    const handleMouseEnter = () => {
      gsap.to(cursor, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "back.out(1.7)",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, {
        opacity: 0,
        scale: 0,
        duration: 0.4,
        ease: "power3.in",
      });
    };

    window.addEventListener("mousemove", moveCursor);
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    // 2. THE INFINITE HELPER
    const items = gsap.utils.toArray(".marquee-item");
    const horizontalLoop = (items, config) => {
      items = gsap.utils.toArray(items);
      config = config || {};
      let tl = gsap.timeline({
          repeat: config.repeat,
          paused: config.paused,
          defaults: { ease: "none" },
          onReverseComplete: () =>
            tl.totalTime(tl.rawTime() + tl.duration() * 100),
        }),
        length = items.length,
        startX = items[0].offsetLeft,
        widths = [],
        xPercents = [],
        totalWidth,
        pixelsPerSecond = (config.speed || 1) * 100;

      gsap.set(items, {
        xPercent: (i, target) => {
          let w = (widths[i] = parseFloat(
            gsap.getProperty(target, "width", "px")
          ));
          xPercents[i] =
            (parseFloat(gsap.getProperty(target, "x", "px")) / w) * 100 +
            gsap.getProperty(target, "xPercent");
          return xPercents[i];
        },
      });
      gsap.set(items, { x: 0 });
      totalWidth =
        items[length - 1].offsetLeft +
        (xPercents[length - 1] / 100) * widths[length - 1] -
        startX +
        items[length - 1].offsetWidth +
        (parseFloat(config.paddingRight) || 0);
      for (let i = 0; i < length; i++) {
        let item = items[i];
        let curX = (xPercents[i] / 100) * widths[i];
        let distanceToStart = item.offsetLeft - startX;
        let distanceToLoop = distanceToStart + widths[i];
        tl.to(
          item,
          {
            xPercent: ((curX - distanceToLoop) / widths[i]) * 100,
            duration: distanceToLoop / pixelsPerSecond,
          },
          0
        ).fromTo(
          item,
          { xPercent: ((curX - distanceToLoop + totalWidth) / widths[i]) * 100 },
          {
            xPercent: xPercents[i],
            duration:
              (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
            immediateRender: false,
          },
          distanceToLoop / pixelsPerSecond
        );
      }
      return tl;
    };

    const loop = horizontalLoop(items, {
      speed: 1,
      repeat: -1,
      paddingRight: 40,
    });

    // 3. SCROLL VELOCITY
    ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity() / 150);
        gsap.to(loop, { timeScale: 1 + velocity, duration: 0.3 });
        gsap.to(loop, { timeScale: 1, duration: 1, delay: 0.3 });
      },
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      loop.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const MarqueeGroup = () => (
    <div className="marquee-item flex items-center shrink-0 gap-x-10 px-5">
      <h2 className="text-black text-[10vw] lg:text-[8vw] font-medium tracking-tighter leading-[0.9]">
        Chasing Consumers
      </h2>
      <div className="relative w-[15vw] lg:w-[10vw] aspect-square rounded-2xl lg:rounded-3xl overflow-hidden">
        <Image src={img1} alt="Work" fill className="object-cover" sizes="15vw" />
      </div>
      <h2 className="text-black text-[10vw] lg:text-[8vw] font-medium tracking-tighter leading-[0.9]">
        Not Algorithms
      </h2>
      <div className="relative w-[15vw] lg:w-[10vw] aspect-square rounded-2xl lg:rounded-3xl overflow-hidden bg-gray-200">
        <Image src={img2} alt="Team" fill className="object-cover" sizes="15vw" />
      </div>
    </div>
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full py-10 lg:py-20 overflow-hidden bg-transparent cursor-none"
    >
      {/* UPDATED CUSTOM CURSOR - BUTTON STYLE */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[999] pointer-events-none 
                   flex items-center justify-center gap-2
                   px-8 py-5 bg-[#b2f6e3] text-black 
                   rounded-full shadow-lg opacity-0 scale-0 whitespace-nowrap"
      >
        <span className="text-[12px] xl:text-[14px] font-bold uppercase tracking-tight">
          Send Us Your Brief
        </span>
        <ArrowUpRight className="size-4 xl:size-5" />
      </div>

      <div ref={sliderRef} className="flex whitespace-nowrap">
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </section>
  );
}