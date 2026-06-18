"use client";

import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[calc(100vh-72px)] w-full bg-[#030303] overflow-hidden flex items-center font-['Orbitron',_sans-serif]">
      
      {/* 🌌 BACKGROUND IMAGE CONTAINER */}
      <div className="absolute inset-y-0 right-0 left-0 md:left-[20%] z-0">
        <div 
          className="w-full h-170 bg-cover bg-center opacity-100 md:opacity-100"
          style={{
            backgroundImage: "url('/images/car.png')",
          }}
        />
      </div>

      <div className="absolute inset-y-0 left-0 w-full md:w-[35%] bg-[#030303] z-10" />
      
      
      <div className="absolute inset-y-0 left-0 md:left-[35%] w-full md:w-[40%] bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent z-10" />
      
     
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030303] to-transparent z-10" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#030303]/50 to-transparent z-10" />

      {/* 📦 CONTENT WRAPPER */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-16 relative z-20 flex flex-col justify-center min-h-[calc(100vh-72px)]">
        
        {/* 🟢 LIVE BADGE (Top Right - Exact Match from Screenshot from 2026-06-17 22-09-50.jpg) */}
        <div className="absolute top-4 right-6 md:top-6 md:right-12 inline-flex items-center gap-2 bg-black/80 backdrop-blur-md border border-zinc-800 rounded-sm px-3 py-1.5 text-[11px] font-bold tracking-widest uppercase z-30">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-400 border border-emerald-500/40 px-1 rounded-sm text-[10px] font-extrabold">LIVE</span>
          <span className="text-zinc-400 font-sans mx-0.5">:</span>
          <span className="text-zinc-300 font-sans normal-case text-[12px] font-medium tracking-normal">Episode 14 . Bengaluru Regionals</span>
          <a href="#watch" className="text-[#FF4646] hover:text-white transition-colors ml-2 text-[11px] font-black tracking-wider no-underline">
            WATCH LIVE
          </a>
        </div>

        {/* 🎯 MAIN HEADING */}
        <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black tracking-wider text-white leading-[1.15] uppercase mb-5 max-w-3xl mt-12 md:mt-0">
          India's Ultimate <br />
          <span className="text-white">Robotics Arena</span>
        </h1>

        {/* 📄 SUBTITLE */}
        <p className="text-zinc-300 text-sm sm:text-base max-w-lg mb-10 font-sans tracking-wide leading-relaxed font-normal opacity-90">
          Build.Compete.Rank.The National <br />
          Ecosystem for Robotics Arena
        </p>

        {/* ⚡ ACTION BUTTONS */}
        <div className="flex flex-row items-center gap-4 w-full sm:w-auto">
          {/* Create Account Button */}
          <button className="bg-gradient-to-r from-[#FF4646] to-[#A82222] hover:from-[#E03535] hover:to-[#8C1A1A] text-white font-bold text-[12px] tracking-widest uppercase rounded-[4px] px-8 py-3.5 transition-all duration-300 shadow-md shadow-red-950/20 active:scale-[0.98]">
            CREATE ACCOUNT
          </button>
          
          {/* Explore Events Button */}
          <button className="border border-zinc-600 hover:border-white text-white font-bold text-[12px] tracking-widest uppercase rounded-[4px] px-8 py-3.5 bg-black/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
            EXPLORE EVENTS
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;