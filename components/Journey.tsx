"use client";

import React from "react";

interface StepProps {
  stepNumber: string;
  title: string;
  icon: React.ReactNode;
}

const UserJourney: React.FC = () => {
  return (
    <section className="relative w-full bg-[#030303] text-white py-16 px-6 md:px-12 flex items-center justify-center font-['Orbitron',_sans-serif] overflow-hidden">
      <div className="max-w-6xl w-full mx-auto text-center relative">
        
        {/* 🎯 SECTION HEADERS */}
        <span className="text-[#FF4646] font-extrabold tracking-widest text-[12px] md:text-[14px] uppercase block mb-3">
          USER JOURNEY
        </span>
        <h2 className="text-2xl md:text-[40px] font-black tracking-wider uppercase mb-4 text-white">
          YOUR PATH TO THE LEAGUE
        </h2>
        <p className="text-zinc-500 font-sans text-xs md:text-sm max-w-xl mx-auto mb-20 tracking-wide">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>

        {/* 📦 TIMELINE CONTAINER WITH UNBREAKABLE OVERLAY PATH */}
        <div className="relative w-full flex flex-col md:flex-row items-start justify-between gap-16 md:gap-0 px-4">
          
          {/* 🧬 BACKGROUND TRACK LINE (Jo hamesha saare circles ko join rakhegi) */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-blue-600/80 z-0" />

          {/* STEP 1 */}
          <JourneyStep
            stepNumber="STEP 1"
            title="BUILD YOUR TEAM"
            icon={
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
          />

          {/* STEP 2 */}
          <JourneyStep
            stepNumber="STEP 2"
            title="COMPETE ACROSS INDIA"
            icon={
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            }
          />

          {/* STEP 3 */}
          <JourneyStep
            stepNumber="STEP 3"
            title="EARN NATIONAL RANKING & VALUE"
            icon={
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z" />
              </svg>
            }
          />

          {/* STEP 4 */}
          <JourneyStep
            stepNumber="STEP 4"
            title="JOIN THE LEAGUE"
            icon={
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            }
          />

        </div>
      </div>
    </section>
  );
};

/* 🛠️ REUSABLE SINGLE STEP NODE COMPONENT */
const JourneyStep: React.FC<StepProps> = ({ stepNumber, title, icon }) => {
  return (
    <div className="flex-1 flex flex-col items-center text-center z-10 w-full md:w-auto">
      
      {/* Circle Content Structure */}
      <div className="w-24 h-24 rounded-full bg-[#0d0e12] border-[3px] border-[#1d1f26] flex items-center justify-center p-1.5 shadow-[0_0_15px_rgba(37,99,235,0.15)] relative group transition-all duration-300 hover:scale-105">
        
        {/* Double Inner Neon Ring Layer */}
        <div className="absolute inset-1 rounded-full border-2 border-blue-600/60 pointer-events-none" />
        <div className="absolute inset-2 rounded-full border border-blue-500/20 pointer-events-none" />
        
        {/* Deep Black Inner Core */}
        <div className="w-full h-full bg-[#111214] rounded-full flex items-center justify-center border border-zinc-800">
          {icon}
        </div>
      </div>

      {/* Text Details Area */}
      <div className="mt-5 max-w-[190px] mx-auto">
        {/* Small Vertical Indicator Anchor Notch */}
        <div className="w-[2px] h-3 bg-zinc-700 mx-auto mb-2" />
        <span className="text-[#FF4646] font-extrabold text-[11px] tracking-widest block uppercase mb-1">
          {stepNumber}
        </span>
        <h3 className="text-white font-bold text-[13px] tracking-wide leading-snug uppercase">
          {title}
        </h3>
      </div>

    </div>
  );
};

export default UserJourney;