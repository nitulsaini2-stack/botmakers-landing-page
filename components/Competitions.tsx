"use client";

import React from "react";

const Competitions: React.FC = () => {
  return (
    <section className="w-full bg-[#0d0d0e] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops)),_radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-red-950/25 via-[#0d0d0e] to-[#0d0d0e] text-white pt-20 pb-16 px-6 md:px-12 font-['Orbitron',_sans-serif]">
      <div className="max-w-7xl mx-auto">
        
        {/* 🎯 MAIN SECTION HEADING */}
        <h2 className="text-3xl md:text-[36px] font-black tracking-wider uppercase mb-12 text-left">
          COMPETITIONS & EVENTS
        </h2>

        {/* 📦 3-COLUMN EQUAL HEIGHT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* ================= COLUMN 1: LIVE NOW (100% PERFECTLY JOINED) ================= */}
          <div className="flex flex-col">
            <h3 className="text-[#FF4646] font-extrabold tracking-widest text-[12px] uppercase mb-4">
              LIVE NOW
            </h3>
            
            <div className="bg-[#111214] border border-zinc-900 rounded-lg p-6 flex-1 flex flex-col min-h-[460px]">
              {/* Header Info */}
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-[17px] font-bold tracking-wide font-sans text-white">Bengaluru Regionals</h4>
                  <p className="text-zinc-500 text-xs font-sans mt-0.5">Lorem Ipsum</p>
                </div>
                <span className="bg-[#FF4646] text-white text-[9px] font-black px-2 py-0.5 rounded-[2px] uppercase tracking-wider font-sans">
                  Ongoing
                </span>
              </div>
              
              <hr className="border-zinc-800/60 my-3" />

              {/* 📊 TOURNAMENT BRACKET GRAPHIC */}
              <div className="flex-1 flex justify-between items-stretch relative py-4 select-none h-[320px]">
                
                {/* 1️⃣ ROUND 1 MATCHES */}
                <div className="flex flex-col justify-around">
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                </div>

                {/* 2️⃣ FORK LINES SET 1 */}
                <div className="flex flex-col justify-around w-4 -ml-1">
                  {/* Top Fork */}
                  <div className="h-[28%] border-t-2 border-b-2 border-r-2 border-[#FF4646] relative my-auto">
                    <div className="absolute left-full top-1/2 -translate-y-1/2 w-4 h-[2px] bg-[#FF4646]" />
                  </div>
                  {/* Bottom Fork */}
                  <div className="h-[28%] border-t-2 border-b-2 border-r-2 border-[#FF4646] relative my-auto">
                    <div className="absolute left-full top-1/2 -translate-y-1/2 w-4 h-[2px] bg-[#FF4646]" />
                  </div>
                </div>

                {/* 3️⃣ ROUND 2 MATCHES (Perfect alignment to close the gap) */}
                <div className="flex flex-col justify-around ">
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                </div>

                {/* 4️⃣ MEGA FORK LINES SET 2 */}
                <div className="flex flex-col justify-center w-4">
                  <div className="h-[56%] border-t-2 border-b-2 border-r-2 border-[#FF4646] relative">
                    <div className="absolute left-full top-1/2 -translate-y-1/2 w-4 h-[2px] bg-[#FF4646]" />
                  </div>
                </div>

                {/* 5️⃣ ROUND 3 WINNER BOX */}
                <div className="flex flex-col justify-center">
                  <div className="w-16 h-9 bg-[#2A2B2D] rounded-[6px]" />
                </div>

              </div>

            </div>
          </div>

          {/* ================= COLUMN 2: UPCOMING ================= */}
          <div className="flex flex-col">
            <h3 className="text-white font-extrabold tracking-widest text-[12px] uppercase mb-4">
              UPCOMING
            </h3>
            
            <div className="flex flex-col gap-4 flex-1">
              {/* Card 1: Mumbai */}
              <div className="bg-[#111214] border border-zinc-900 rounded-lg p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-[17px] font-bold tracking-wide font-sans text-white mb-4">Event in Mumbai</h4>
                  
                  <div className="grid grid-cols-3 gap-4 font-sans mb-4">
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Date</span>
                      <span className="text-white text-xs font-normal mt-1 block">11/11/25</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Location</span>
                      <span className="text-white text-xs font-normal mt-1 block">BKC</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Category</span>
                      <span className="text-white text-xs font-normal mt-1 block">Lorem</span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#FF4646] hover:bg-[#E03535] text-white font-black text-[12px] tracking-widest uppercase py-3 rounded-[4px] transition-colors border-none outline-none">
                  REGISTER
                </button>
              </div>

              {/* Card 2: Delhi */}
              <div className="bg-[#111214] border border-zinc-900 rounded-lg p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-[17px] font-bold tracking-wide font-sans text-white mb-4">Event in Delhi</h4>
                  
                  <div className="grid grid-cols-3 gap-4 font-sans mb-4">
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Date</span>
                      <span className="text-white text-xs font-normal mt-1 block">11/11/25</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Location</span>
                      <span className="text-white text-xs font-normal mt-1 block">BKC</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 text-[10px] block uppercase font-bold tracking-wider">Category</span>
                      <span className="text-white text-xs font-normal mt-1 block">Lorem</span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-[#FF4646] hover:bg-[#E03535] text-white font-black text-[12px] tracking-widest uppercase py-3 rounded-[4px] transition-colors border-none outline-none">
                  REGISTER
                </button>
              </div>
            </div>
          </div>

          {/* ================= COLUMN 3: PAST RESULTS ================= */}
          <div className="flex flex-col">
            <h3 className="text-white font-extrabold tracking-widest text-[12px] uppercase mb-4">
              PAST RESULTS
            </h3>
            
            <div className="bg-[#111214] border border-zinc-900 rounded-lg p-6 flex-1 flex flex-col justify-start gap-1">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="w-full">
                  <div className="py-3">
                    <h4 className="text-[17px] font-bold tracking-wide font-sans text-white">Bengaluru Regionals</h4>
                    <p className="text-zinc-500 text-xs font-sans mt-0.5">Lorem Ipsum</p>
                  </div>
                  {index < 2 && <hr className="border-zinc-800/40 mt-3" />}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Competitions;