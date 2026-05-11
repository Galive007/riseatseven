"use client";

import React from "react";

export default function LeaderboardBanner() {
  const text = "🚨 The Category Leaderboard - Live Now";

  return (
    <div className="py-2 px-2.5 w-full transition-opacity opacity-100 pointer-events-auto">
      <a 
        href="#" 
        className="group flex justify-center z-[60] relative items-center text-xs w-full py-2 px-5 text-balance text-center tracking-tight leading-none font-semibold rounded-2xl transition transition-rounded lg:text-sm text-gray-900 bg-[#b2f6e3]"
      >
        {/* MOBILE VIEW: Visible only on small screens */}
        <div className="block mt-0.5 lg:hidden">
          {text}
        </div>

        {/* DESKTOP VIEW: The sliding transition logic */}
        <div className="relative overflow-hidden mt-0.5 hidden lg:block">
          
          {/* TOP TEXT: Slides up on hover */}
          <div className="transition duration-300 ease-in-out pointer-fine:group-hover:-translate-y-6">
            {text}
          </div>

          {/* BOTTOM TEXT: Starts at translate-y-6 and slides to 0 on hover */}
          <div className="transition duration-300 ease-in-out absolute top-0 left-0 translate-y-6 pointer-fine:group-hover:translate-y-0">
            {text}
          </div>
          
        </div>
      </a>
    </div>
  );
}