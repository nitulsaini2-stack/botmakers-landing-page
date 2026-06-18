"use client";

import React, { useState } from "react";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#111111] text-white border-b border-zinc-800 sticky top-0 z-50 px-6 py-4 block font-['Orbitron',_sans-serif]">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between relative">
        
        {/* ⚙️ LOGO SECTION */}
        <a
          href="#home"
          className="relative flex items-center h-9 px-3 z-50"
        >
          {/* Top Left Yellow Mark */}
          <div className="absolute top-0 left-0 w-1.5 h-1.5 bg-[#FFC107]"></div>
          {/* Bottom Right Yellow Mark */}
          <div className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-[#FFC107]"></div>

          <div className="flex items-center text-xl font-extrabold italic tracking-wider">
            <Image
              src="/images/brand.png"
              alt="BotLeague Logo"
              width={150}
              height={30}
              className="h-8 w-auto object-contain"
              priority
            />
          </div>
        </a>

        {/* 🌐 NAV LINKS (DESKTOP - Shows when screen >= 700px) */}
        <div className="hidden min-[700px]:block">
          <ul className="flex flex-row items-center gap-8 list-none m-0 p-0 text-[14px] font-semibold tracking-widest uppercase">
            
            {/* 🔴 Events Link */}
            <li className="relative py-1 cursor-pointer">
              <a href="#events" className="text-white no-underline">
                Events
              </a>
              <div className="absolute bottom-[-20px] left-0 right-0 h-[3px] bg-[#FF4646] scale-x-100"></div>
            </li>
            
            {/* Programs Link */}
            <li className="relative py-1 group cursor-pointer">
              <a href="#programs" className="text-zinc-400 group-hover:text-white transition-colors no-underline">
                Programs
              </a>
              <div className="absolute bottom-[-20px] left-0 right-0 h-[3px] bg-[#FF4646] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </li>
            
            {/* Community Link */}
            <li className="relative py-1 group cursor-pointer">
              <a href="#community" className="text-zinc-400 group-hover:text-white transition-colors no-underline">
                Community
              </a>
              <div className="absolute bottom-[-20px] left-0 right-0 h-[3px] bg-[#FF4646] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </li>
            
            {/* Ranks Link */}
            <li className="relative py-1 group cursor-pointer">
              <a href="#ranks" className="text-zinc-400 group-hover:text-white transition-colors no-underline">
                Ranks
              </a>
              <div className="absolute bottom-[-20px] left-0 right-0 h-[3px] bg-[#FF4646] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </li>

          </ul>
        </div>

        {/* 💼 BUTTONS (DESKTOP - Shows when screen >= 700px) */}
        <div className="hidden min-[700px]:flex flex-row items-center gap-4">
          <button className="border border-zinc-600 hover:border-white text-white rounded-lg px-5 py-1.5 text-[12px] font-bold tracking-widest uppercase bg-transparent transition-all">
            LOGIN
          </button>
          <button className="bg-[#FF4646] hover:bg-[#E03535] text-white rounded-lg px-5 py-1.5 text-[12px] font-bold tracking-widest uppercase whitespace-nowrap transition-all">
            REGISTER NOW
          </button>
        </div>

        {/* 🍔 MOBILE HAMBURGER BUTTON (Visible ONLY when screen < 700px) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="min-[700px]:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 border border-zinc-800 rounded bg-zinc-900/40 text-white focus:outline-none z-50 transition-all active:scale-95"
          aria-label="Toggle Menu"
        >
          <span className={`h-[2px] w-5 bg-white rounded transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-[8px]" : ""}`} />
          <span className={`h-[2px] w-5 bg-white rounded transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`} />
          <span className={`h-[2px] w-5 bg-white rounded transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-[8px]" : ""}`} />
        </button>

        {/* 📱 MOBILE DROP-DOWN MENU CONTAINER (Responsive Trigger changed to < 700px) */}
        <div className={`absolute top-full left-[-24px] right-[-24px] bg-[#111111]/98 backdrop-blur-md border-b border-zinc-800 px-6 py-8 flex flex-col gap-6 transition-all duration-300 ease-in-out min-[700px]:hidden z-40 shadow-2xl ${isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 pointer-events-none invisible"}`}>
          
          {/* Links List */}
          <ul className="flex flex-col gap-5 list-none m-0 p-0 text-[15px] font-bold tracking-widest uppercase text-left">
            <li>
              <a href="#events" onClick={() => setIsOpen(false)} className="text-white block pb-1 border-b border-[#FF4646]/30">
                Events <span className="text-[#FF4646] text-xs ml-1">●</span>
              </a>
            </li>
            <li>
              <a href="#programs" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white block transition-colors">
                Programs
              </a>
            </li>
            <li>
              <a href="#community" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white block transition-colors">
                Community
              </a>
            </li>
            <li>
              <a href="#ranks" onClick={() => setIsOpen(false)} className="text-zinc-400 hover:text-white block transition-colors">
                Ranks
              </a>
            </li>
          </ul>

          <hr className="border-zinc-800/80 my-1" />

          {/* Action Buttons for Mobile */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full">
            <button className="w-full border border-zinc-600 text-white rounded-lg py-3 text-[13px] font-bold tracking-widest uppercase bg-transparent text-center">
              LOGIN
            </button>
            <button className="w-full bg-[#FF4646] text-white rounded-lg py-3 text-[13px] font-bold tracking-widest uppercase text-center">
              REGISTER NOW
            </button>
          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;