"use client";

import React from "react";
import Image from "next/image";

interface DisciplineCardProps {
  title: string;
  imageUrl?: string;
  imagePlaceholderText: string;
  accentBg?: string;
}

const CompetitionDisciplines: React.FC = () => {
  return (
    <section className="relative w-full bg-[#030303] text-white py-24 px-6 md:px-12 lg:px-20 font-['Orbitron',_sans-serif] overflow-hidden">
      
      {/* 🧬 BACKGROUND CIRCUITRY MESH EFFECT */}
      <div className="absolute right-0 bottom-0 w-full max-w-[600px] h-[350px] opacity-15 pointer-events-none select-none z-0">
        <svg className="w-full h-full text-zinc-400" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M10 50 h30 l10 -10 h20 l5 5 h15" />
          <path d="M20 70 h25 l5 5 h30" />
          <path d="M40 30 h15 l10 10 h20" />
          <circle cx="40" cy="50" r="1" fill="currentColor" />
          <circle cx="70" cy="40" r="1" fill="currentColor" />
          <circle cx="50" cy="75" r="1" fill="currentColor" />
          <circle cx="80" cy="30" r="1" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 🎯 SECTION HEADERS */}
        <span className="text-[#FF4646] font-extrabold tracking-widest text-[12px] md:text-[14px] uppercase block mb-2">
          SPORTS
        </span>
        <h2 className="text-2xl md:text-[36px] font-black tracking-wider uppercase mb-12 text-left">
          COMPETITION DISCIPLINES
        </h2>

        {/* 📦 RESPONSIVE GRID LAYOUT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
          
          {/* CARD 1: ROBO RACE */}
          <DisciplineCard 
            title="Robo Race" 
            imageUrl="/images/1.jpg"
            imagePlaceholderText="Robo Race Active Arena View"
            accentBg="bg-zinc-800"
          />

          {/* CARD 2: LINE FOLLOWER */}
          <DisciplineCard 
            title="Line Follower" 
            imageUrl="/images/2.jpg"
            imagePlaceholderText="Line Follower White Grid Path"
            accentBg="bg-zinc-100 text-zinc-900"
          />

          {/* CARD 3: RC RACING */}
          <DisciplineCard 
            title="RC Racing" 
            imageUrl="/images/3.jpg"
            imagePlaceholderText="RC Racing Dust Trail View"
            accentBg="bg-zinc-700"
          />

          {/* CARD 4: FPV DRONE RACING */}
          <DisciplineCard 
            title="FPV Drone Racing & Aeromodelling" 
            imageUrl="/images/5.jpg"
            imagePlaceholderText="FPV Drone Night City Horizon"
            accentBg="bg-zinc-900"
          />

          {/* CARD 5: ROBO HOCKEY */}
          <DisciplineCard 
            title="Robo Hockey" 
            imageUrl="/images/6.jpg"
            imagePlaceholderText="Robo Hockey Neon Power Glow"
            accentBg="bg-gradient-to-b from-blue-900/40 to-black"
          />

          {/* CARD 6: ROBO WAR */}
          <DisciplineCard 
            title="Robo War" 
            imageUrl="/images/8.png"
            imagePlaceholderText="Robo War Combat Sparks Arena"
            accentBg="bg-zinc-800"
          />
          
          {/* 🖼️ CARD 7: FIXED 2-COLUMN SPAN WITH BLACK BG & NO BORDER */}
          <div className="relative w-full h-60 aspect-[4/3] sm:aspect-[1.35/1] lg:col-span-2 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:scale-[1.01] flex items-center justify-center bg-black">  
            <Image
              src="/images/7.png"
              alt="Robo War Combat Sparks Arena"
              fill
              sizes="(max-w-4xl) 50vw"
              className="object-cover"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
};

/* 🛠️ REUSABLE SINGLE DISCIPLINE CARD COMPONENT */
const DisciplineCard: React.FC<DisciplineCardProps> = ({ 
  title, 
  imageUrl, 
  imagePlaceholderText, 
  accentBg = "bg-zinc-800" 
}) => {
  return (
    <div className="group relative w-full aspect-[4/3] sm:aspect-[1.35/1] bg-[#111214] border border-zinc-800/80 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:border-zinc-700 hover:scale-[1.02] flex flex-col justify-between">
      
      {/* 🖼️ MEDIA IMAGE CONTAINER */}
      <div className={`relative w-full flex-1 flex items-center justify-center overflow-hidden text-center font-sans text-[11px] font-medium tracking-wide text-zinc-500/80 select-none border-b border-zinc-900/50 ${accentBg}`}>
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={title}
            fill
            sizes="(max-w-7xl) 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={imageUrl.includes('1.jpg')}
          />
        ) : (
          <span>[{imagePlaceholderText}]</span>
        )}
      </div>

    </div>
  );
};

export default CompetitionDisciplines;