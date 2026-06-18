"use client";

import React from "react";
import Image from "next/image";

// Interface for benefits on the left side
interface AdvantageItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const TheLeagueAdvantage: React.FC = () => {
  return (
    <section className="relative w-full bg-[#0d0d0e] text-white py-24 px-6 md:px-12 lg:px-20 font-['Orbitron',_sans-serif] overflow-hidden">
      
      {/* 🧬 BACKGROUND GRAPHICS & SHADOW GLOWS */}
      <div className="absolute left-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full bg-[#FF4646]/5 blur-[120px] pointer-events-none select-none z-0" />
      <div className="absolute right-[-5%] bottom-[-5%] w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* 📋 LEFT BLOCK: CONTENT HEADERS & BENEFITS LIST */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="text-[#FF4646] font-extrabold tracking-widest text-[13px] md:text-[15px] uppercase block mb-2">
            WHY REGISTER ?
          </span>
          <h2 className="text-2xl md:text-[38px] font-black tracking-wider uppercase mb-14 text-left leading-tight">
            THE LEAGUE ADVANTAGE
          </h2>

          <div className="flex flex-col gap-10">
            {/* ITEM 1: NATIONAL RECOGNITION */}
            <AdvantageItem 
              title="NATIONAL RECOGNITION"
              description='"Benchmark your skills on India&apos;s official robotics leaderboard."'
              icon={
                <svg className="w-8 h-8 text-[#FF4646]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              }
            />

            {/* ITEM 2: FAIR JUDGING */}
            <AdvantageItem 
              title="FAIR JUDGING"
              description='"Compete with confidence under standardized, expert-led evaluation."'
              icon={
                <svg className="w-8 h-8 text-[#FF4646]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              }
            />

            {/* ITEM 3: CAREER OPS */}
            <AdvantageItem 
              title="CAREER OPS"
              description='"Bridge the gap between arena victories and top-tier tech placements."'
              icon={
                <svg className="w-8 h-8 text-[#FF4646]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            />

            {/* ITEM 4: HIGH-ENERGY ECO */}
            <AdvantageItem 
              title="HIGH - ENERGY ECO"
              description='"Join a nationwide community of elite innovators and robotics athletes."'
              icon={
                <svg className="w-8 h-8 text-[#FF4646]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* 📊 RIGHT BLOCK: CYBER LEADERBOARD WIDGET CONTAINER */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
          <div className="relative w-full max-w-[380px] bg-[#111215] border border-zinc-800 rounded-2xl p-6 shadow-2xl overflow-hidden flex flex-col items-center">
            
            {/* Cyber Circuit Mesh Background Overlay inside Leaderboard */}
            <div className="absolute inset-0 opacity-20 pointer-events-none select-none z-0">
              <svg className="w-full h-full text-blue-500" viewBox="0 0 100 120" fill="none" stroke="currentColor" strokeWidth="0.3">
                <path d="M20 10 v30 h20 l10 10 v40" />
                <path d="M80 15 v25 h-15 l-5 5 v50" />
                <circle cx="20" cy="10" r="1" fill="currentColor" />
                <circle cx="40" cy="40" r="1" fill="currentColor" />
                <circle cx="65" cy="40" r="1" fill="currentColor" />
              </svg>
            </div>

            {/* Title */}
            <div className="relative z-10 text-center mb-6 w-full border-b border-zinc-900 pb-3">
              <h3 className="text-zinc-400 font-extrabold text-[15px] tracking-[0.2em] uppercase">
                LEADERBOARD
              </h3>
            </div>

            {/* Rank 1 Highlight Spot */}
            <div className="relative z-10 flex flex-col items-center mb-6 w-full bg-[#16181c] rounded-xl py-4 px-6 border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.05)]">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center border border-yellow-500/40 mb-2">
                <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-[10px] text-zinc-500 font-medium tracking-wider uppercase font-sans">
                #01 - Player Name
              </span>
              <span className="text-xl font-black text-white tracking-widest mt-0.5">
                508754
              </span>
            </div>

            {/* Sub Ranks List (02 to 08) */}
            <div className="relative z-10 w-full flex flex-col gap-2.5">
              <LeaderboardRow rank="02" name="Player Name" score="22000" color="text-cyan-400" bgColor="bg-cyan-500/10" borderColor="border-cyan-500/20" />
              <LeaderboardRow rank="03" name="Player Name" score="20030" color="text-cyan-400" bgColor="bg-cyan-500/10" borderColor="border-cyan-500/20" />
              <LeaderboardRow rank="04" name="Player Name" score="19500" color="text-pink-500" bgColor="bg-pink-500/10" borderColor="border-pink-500/20" />
              <LeaderboardRow rank="05" name="Player Name" score="15060" color="text-pink-500" bgColor="bg-pink-500/10" borderColor="border-pink-500/20" />
              <LeaderboardRow rank="06" name="Player Name" score="13865" color="text-pink-500" bgColor="bg-pink-500/10" borderColor="border-pink-500/20" />
              <LeaderboardRow rank="07" name="Player Name" score="10954" color="text-pink-500" bgColor="bg-pink-500/10" borderColor="border-pink-500/20" />
              <LeaderboardRow rank="08" name="Player Name" score="9057" color="text-pink-500" bgColor="bg-pink-500/10" borderColor="border-pink-500/20" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

/* 🛠️ SUB-COMPONENT: LEFT SIDE ADVANTAGE FEATURE LISTS */
const AdvantageItem: React.FC<AdvantageItemProps> = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-5 group">
      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center transition-all duration-300 group-hover:border-[#FF4646]/30 group-hover:bg-zinc-900">
        {icon}
      </div>
      <div className="flex flex-col text-left">
        <h4 className="text-white text-[16px] md:text-[18px] font-black tracking-wide mb-1 transition-colors group-hover:text-[#FF4646]">
          {title}
        </h4>
        <p className="text-zinc-400 font-sans text-[13px] md:text-[14px] leading-relaxed font-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

/* 🛠️ SUB-COMPONENT: LEADERBOARD LIST ROWS */
interface LeaderboardRowProps {
  rank: string;
  name: string;
  score: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const LeaderboardRow: React.FC<LeaderboardRowProps> = ({ rank, name, score, color, bgColor, borderColor }) => {
  return (
    <div className={`w-full flex items-center justify-between bg-[#15161a] border border-zinc-800/80 rounded-lg py-2 px-3 transition-all duration-300 hover:border-zinc-700`}>
      <div className="flex items-center gap-3">
        {/* Rank Number */}
        <span className="text-[11px] font-bold text-zinc-500 font-sans">{rank}</span>
        
        {/* User Icon Wrapper */}
        <div className={`w-6 h-6 rounded flex items-center justify-center ${bgColor} border ${borderColor}`}>
          <svg className={`w-3.5 h-3.5 ${color}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        </div>

        {/* Username */}
        <span className="text-[11px] font-semibold text-zinc-400 font-sans tracking-wide">
          {name}
        </span>
      </div>

      {/* Score and Shield Icon */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-bold text-zinc-300 tracking-wider font-sans">
          {score}
        </span>
        <svg className={`w-3.5 h-3.5 ${color} opacity-80`} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944a11.954 11.954 0 007.834 3.056 12.02 12.02 0 01-1.83 8.163 11.986 11.986 0 01-5.632 4.673l-.372.136-.372-.136a11.986 11.986 0 01-5.632-4.673 12.02 12.02 0 01-1.83-8.163z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

export default TheLeagueAdvantage;