import React from 'react';
import Link from 'next/link';
import Logo from '@/Components/Logo';

/**
 * Reusable transition component for anchor links.
 * Mimics the "sliding" effect from the Leaderboard banner.
 */
const TransitionLink = ({ href, children, className = "" }) => {
  return (
    <Link href={href} className={`group relative overflow-hidden inline-block ${className}`}>
      <span className="relative block overflow-hidden">
        {/* Top layer: moves up on hover */}
        <span className="block transition-transform duration-300 group-hover:-translate-y-[110%]">
          {children}
        </span>
        {/* Bottom layer: absolute, moves into view on hover */}
        <span className="absolute top-0 left-0 block translate-y-[110%] transition-transform duration-300 group-hover:translate-y-0">
          {children}
        </span>
      </span>
    </Link>
  );
};

const Footer = () => {
  const socialPlatforms = [
    { name: 'facebook', icon: <FacebookIcon /> },
    { name: 'x', icon: <XIcon /> },
    { name: 'linkedin', icon: <LinkedInIcon /> },
    { name: 'youtube', icon: <YouTubeIcon /> },
    { name: 'tiktok', icon: <TikTokIcon /> },
    { name: 'instagram', icon: <InstagramIcon /> },
  ];

  return (
    <footer className="w-full p-2 bg-transparent font-sans">
      {/* Main Container */}
      <div className="bg-[#0B0B0B] rounded-[1.5rem] md:rounded-[1.5rem] p-4 md:p-7 flex flex-col overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-12 mb-10 md:mb-20">
          {/* Left: Newsletter & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-8">
            <h2 className="text-2xl md:text-4xl mt-5 mb-2 font-medium text-white tracking-tight leading-tight">
              Stay updated with Rise news
            </h2>

            {/* Email Input */}
            <div className="relative w-full max-w-md group">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full bg-[#1A1A1A] text-white rounded-full py-3 md:py-4 px-3 md:px-6 outline-none border border-transparent focus:border-gray-700 transition-all placeholder:text-gray-500"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#A7F3D0] p-2.5 rounded-full hover:scale-105 transition-transform duration-200">
                <DiagonalArrow className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* SOCIAL BUTTONS */}
            <div className="flex flex-wrap gap-2">
              {socialPlatforms.map((social) => (
                <Link
                  key={social.name}
                  href="#"
                  className="bg-white hover:bg-[#A7F3D0] h-auto md:h-8 px-1 md:px-3 rounded-full hover:rounded-lg transition-all duration-300 flex items-center gap-1 md:gap-3 group shrink-0"
                >
                  <div className="text-black w-[15px] h-[15px] flex justify-center items-center">
                    {social.icon}
                  </div>
                  <DiagonalArrow className="w-4.5 h-4.5 text-black" />
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="grid grid-cols-2 md:grid-cols-2 col-span-1 md:col-span-2 gap-4">
              <div className="border-l border-gray-800/60 pl-2 md:pl-6 flex flex-col gap-0 md:gap-2">
                {["Services", "Work", "About", "Culture", "Meet The Risers"].map((link) => (
                  <TransitionLink key={link} href="#" className="text-white text-lg font-medium hover:text-[#A7F3D0] transition-colors">
                    {link}
                  </TransitionLink>
                ))}
              </div>
              <div className="border-l border-gray-800/60 pl-2 md:pl-6 flex flex-col gap-0 md:gap-2">
                {["Testimonials", "Blog", "Webinars", "Careers"].map((link) => (
                  <TransitionLink key={link} href="#" className="text-white text-lg font-medium hover:text-[#A7F3D0] transition-colors">
                    {link}
                  </TransitionLink>
                ))}
              </div>
            </div>
            <div className="border-l border-gray-800/60 pl-2 md:pl-6 flex flex-col gap-0 md:gap-2">
              {["Sheffield", "Manchester", "London", "New York", "Contact"].map((link) => (
                <TransitionLink key={link} href="#" className="text-white text-lg font-medium hover:text-[#A7F3D0] transition-colors">
                  {link}
                </TransitionLink>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Typography */}
        <div className="w-full mt-auto pt-0 md:pt-10 border-t border-gray-800/20">
          <Logo className="text-white w-full h-auto" />
        </div>

        {/* Bottom Bar */}
        {/* Bottom Bar */}
        <div className="mt-5 md:mt-8 pt-5 md:pt-8 border-t border-gray-800/40 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 text-[10px] text-gray-500 tracking-widest font-bold">

          {/* LEFT SIDE */}
          <div className="flex flex-wrap items-center gap-y-2 text-white">

            <span className="after:content-['•'] after:mx-2 after:text-white">© 2025 Rise at Seven Ltd. All rights reserved</span>

            {/* RED MARK 1 */}
            <Link
              href="#"
              className="text-white transition-colors after:content-['•'] after:mx-2 after:text-white"
            >
              Company Number 11955187
            </Link>

            {/* RED MARK 2 */}
            <Link
              href="#"
              className="text-white transition-colors after:content-['•'] after:mx-2 after:text-white"
            >
              VAT Registered GB 322402945
            </Link>

            {/* RED MARK 3 */}
            <Link
              href="#"
              className="text-white transition-colors after:content-['•'] after:mx-2 after:text-white"
            >
              Privacy Policy
            </Link>

            <Link href="#" className="text-white transition-colors after:content-['•'] after:mx-2 after:text-white">
              Terms & conditions
            </Link>
          </div>

          {/* RIGHT SIDE */}
          <div className="text-white">
            Website MadeByShape
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- ICON COMPONENTS ---

const DiagonalArrow = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M9.198 21.5h4v-8.01h3.204l.4-4h-3.604v-2c0-1.054.256-1.5 1.23-1.5H16.5v-4h-3.078c-3.614 0-5.224 1.53-5.224 4.5v3h-2.432v4h2.432V21.5z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default Footer;