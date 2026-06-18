"use client";

import React from "react";

const WhatIsBotLeague: React.FC = () => {
  return (
    <section className="w-full bg-[#0d0d0e] text-white py-20 px-6 md:px-12 lg:px-20 font-['Orbitron',_sans-serif] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* 📝 LEFT COLUMN: CONTENT CONTENT SECTIONS (Takes 7 Cols out of 12) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          
          {/* Main Title Head */}
          <h2 className="text-2xl md:text-[36px] font-black tracking-wider uppercase mb-16 text-left border-none">
            WHAT IS BOTLEAGUE?
          </h2>

          {/* 📊 2x2 METRIC/FEATURE GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-8">
            
            {/* ITEM 1 */}
            <div className="flex flex-col items-start text-left">
              <span className="text-[#FF4646] text-xl font-black mb-2 block">1.</span>
              <h3 className="text-white text-[19px] font-black tracking-wide uppercase mb-2">
                STRUCTURED EVENTS
              </h3>
              <p className="text-zinc-500 font-sans text-[13px] leading-relaxed max-w-[280px]">
                "From one-off events to a year-round competitive season."
              </p>
            </div>

            {/* ITEM 2 */}
            <div className="flex flex-col items-start text-left">
              <span className="text-[#FF4646] text-xl font-black mb-2 block">2.</span>
              <h3 className="text-white text-[19px] font-black tracking-wide uppercase mb-2">
                DIGITAL IDENTITY
              </h3>
              <p className="text-zinc-500 font-sans text-[13px] leading-relaxed max-w-[280px]">
                "Your professional robotics legacy, tracked and verified."
              </p>
            </div>

            {/* ITEM 3 */}
            <div className="flex flex-col items-start text-left">
              <span className="text-[#FF4646] text-xl font-black mb-2 block">3.</span>
              <h3 className="text-white text-[19px] font-black tracking-wide uppercase mb-2">
                NATIONAL RANKING
              </h3>
              <p className="text-zinc-500 font-sans text-[13px] leading-relaxed max-w-[280px]">
                "Benchmark your skills against the best engineers in India."
              </p>
            </div>

            {/* ITEM 4 */}
            <div className="flex flex-col items-start text-left">
              <span className="text-[#FF4646] text-xl font-black mb-2 block">4.</span>
              <h3 className="text-white text-[19px] font-black tracking-wide uppercase mb-2">
                CAREER PATHWAY
              </h3>
              <p className="text-zinc-500 font-sans text-[13px] leading-relaxed max-w-[280px]">
                "Turning arena victories into real-world industry opportunities."
              </p>
            </div>

          </div>
        </div>

        {/* 🎨 RIGHT COLUMN: TECHNICAL SCHEMATIC DIAGRAM (Takes 5 Cols out of 12) */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end select-none">
          <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center opacity-85">
            
            {/* Central Master Circle Node */}
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-zinc-700 flex items-center justify-center relative p-1 animate-[spin_50s_linear_infinite]">
              <div className="absolute inset-0 rounded-full border border-zinc-800 scale-110" />
            </div>

            {/* Inner Fixed Core Graphics */}
            <div className="absolute w-14 h-14 bg-[#111214] border border-zinc-800 rounded-full flex items-center justify-center shadow-2xl">
              {/* Technical Core Minimal Logo Icon Shape */}
              <div className="w-6 h-6 border-2 border-zinc-400 rotate-45 flex items-center justify-center rounded-sm">
                <div className="w-2 h-2 bg-[#FF4646] rounded-full" />
              </div>
            </div>

            {/* 🛰️ ORBITING HUBS & CONNECTOR LINES */}
            
            {/* Top Right Gear Block */}
            <div className="absolute -top-1 -right-1 flex flex-col items-center">
              <div className="w-12 h-12 bg-[#0a0a0c] border border-zinc-800 rounded-lg flex items-center justify-center p-2.5">
                <svg className="w-full h-full text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                </svg>
              </div>
              <div className="w-[1px] h-10 bg-zinc-800 -rotate-45 origin-top mt-1" />
            </div>

            {/* Top Left Browser UI Node */}
            <div className="absolute -top-1 -left-1 flex flex-col items-center">
              <div className="w-12 h-12 bg-[#0a0a0c] border border-zinc-800 rounded-lg flex flex-col p-1.5 justify-start gap-1">
                <div className="flex gap-0.5 border-b border-zinc-900 pb-1">
                  <div className="w-1 h-1 rounded-full bg-zinc-600" />
                  <div className="w-1 h-1 rounded-full bg-zinc-600" />
                </div>
                <div className="w-full h-1 bg-zinc-800 rounded-sm" />
                <div className="w-2/3 h-1 bg-zinc-800 rounded-sm" />
              </div>
              <div className="w-[1px] h-10 bg-zinc-800 rotate-45 origin-top mt-1" />
            </div>

            {/* Bottom Left Case Terminal Node */}
            <div className="absolute -bottom-1 -left-1 flex flex-col-reverse items-center">
              <div className="w-12 h-12 bg-[#0a0a0c] border border-zinc-800 rounded-lg flex flex-col p-2 justify-center gap-1">
                <div className="w-full h-2.5 border border-zinc-800 rounded-sm flex items-center px-1"><div className="w-full h-[1px] bg-zinc-600" /></div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-sm" />
              </div>
              <div className="w-[1px] h-10 bg-zinc-800 -rotate-45 origin-bottom mb-1" />
            </div>

            {/* Bottom Right Terminal Microchip Node */}
            <div className="absolute -bottom-1 -right-1 flex flex-col-reverse items-center">
              <div className="w-12 h-12 bg-[#0a0a0c] border border-zinc-800 rounded-lg flex items-center justify-center p-2.5">
                <div className="w-full h-full border border-dashed border-zinc-700 rounded-sm flex items-center justify-center">
                  <div className="w-3 h-3 bg-zinc-800 rounded-xs" />
                </div>
              </div>
              <div className="w-[1px] h-10 bg-zinc-800 rotate-45 origin-bottom mb-1" />
            </div>

            {/* Outer Linear Accent Guides */}
            <svg className="absolute inset-0 w-full h-full text-zinc-800 pointer-events-none" fill="none" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
              <line x1="18" y1="18" x2="38" y2="38" stroke="currentColor" strokeWidth="0.75" />
              <line x1="82" y1="18" x2="62" y2="38" stroke="currentColor" strokeWidth="0.75" />
              <line x1="18" y1="82" x2="38" y2="62" stroke="currentColor" strokeWidth="0.75" />
              <line x1="82" y1="82" x2="62" y2="62" stroke="currentColor" strokeWidth="0.75" />
            </svg>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhatIsBotLeague;