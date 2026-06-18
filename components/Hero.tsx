"use client";

import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[calc(80vh-60px)] w-full bg-[#030303] overflow-hidden flex items-center font-['Orbitron',_sans-serif]">
      
      {/* 🌌 BACKGROUND IMAGE CONTAINER */}
      <div className="absolute inset-y-0 right-0 left-0 min-[800px]:left-[20%] z-0">
        <div 
          className="w-full h-180 bg-cover bg-center opacity-100 transition-all duration-300"
          style={{
            backgroundImage: "url('/images/car.png')",
          }}
        />
      </div>

      {/* 🖤 BLACK OVERLAYS & GRADIENTS */}
      {/* Bug Fix: w-[35%] ko w-[36%] kiya taaki subpixel gap overlap hokar chup jaye */}
      <div className="hidden min-[800px]:block absolute inset-y-0 left-0 w-[36%] bg-[#030303] z-10" />
      
      {/* Gradient starts exactly at 35% but overlaps perfectly with the solid layer */}
      <div className="hidden min-[800px]:block absolute inset-y-0 left-[35%] w-[40%] bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent z-10" />
      
      {/* Soft edge shaders */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030303]/80 via-[#030303]/40 to-transparent z-10 min-[800px]:from-[#030303]" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#030303]/50 to-transparent z-10" />

      {/* 📦 CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-16 relative z-20 flex flex-col justify-center min-h-[calc(100vh-60px)]">
        
        {/* 🟢 LIVE BADGE */}
        <div className="absolute top-4 right-6 min-[800px]:top-6 min-[800px]:right-12 inline-flex items-center gap-2 bg-black/80 backdrop-blur-md border border-zinc-800 rounded-sm px-3 py-1.5 text-[11px] font-bold tracking-widest uppercase z-30 max-w-[calc(100%-48px)] overflow-x-auto whitespace-nowrap">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 border border-emerald-500/40 px-1 rounded-sm text-[10px] font-extrabold flex-shrink-0">LIVE</span>
          <span className="text-zinc-400 font-sans mx-0.5 flex-shrink-0">:</span>
          <span className="text-zinc-300 font-sans normal-case text-[12px] font-medium tracking-normal truncate">Episode 14 . Bengaluru Regionals</span>
          <a href="#watch" className="text-[#FF4646] hover:text-white transition-colors ml-2 text-[11px] font-black tracking-wider no-underline flex-shrink-0">
            WATCH LIVE
          </a>
        </div>

        {/* 🎯 MAIN HEADING */}
        <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black tracking-wider text-white leading-[1.15] uppercase mb-5 max-w-3xl mt-16 min-[800px]:mt-0 [text-shadow:_0_4px_12px_rgba(0,0,0,0.8)]">
          India's Ultimate <br />
          <span className="text-white">Robotics Arena</span>
        </h1>

        {/* 📄 SUBTITLE */}
        <p className="text-zinc-300 text-sm sm:text-base max-w-lg mb-10 font-sans tracking-wide leading-relaxed font-normal opacity-90 [text-shadow:_0_2px_8px_rgba(0,0,0,0.8)]">
          Build.Compete.Rank.The National <br />
          Ecosystem for Robotics Arena
        </p>

        {/* ⚡ ACTION BUTTONS */}
        <div className="flex flex-row items-center gap-4 w-full sm:w-auto">
          <button className="bg-gradient-to-r from-[#FF4646] to-[#A82222] hover:from-[#E03535] hover:to-[#8C1A1A] text-white font-bold text-[12px] tracking-widest uppercase rounded-[4px] px-6 sm:px-8 py-3.5 transition-all duration-300 shadow-lg shadow-black/50 active:scale-[0.98]">
            CREATE ACCOUNT
          </button>
          
          <button className="border border-zinc-600 hover:border-white text-white font-bold text-[12px] tracking-widest uppercase rounded-[4px] px-6 sm:px-8 py-3.5 bg-black/60 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 shadow-lg shadow-black/50">
            EXPLORE EVENTS
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;