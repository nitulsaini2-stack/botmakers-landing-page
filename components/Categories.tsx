"use client";

import React from "react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isHighlighted?: boolean;
}

const CategoriesSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0d0d0e] text-white py-20 px-6 md:px-12 lg:px-16 font-['Orbitron',_sans-serif]">
      <div className="max-w-7xl mx-auto">
        
        {/* 🎯 SECTION HEADING */}
        <h2 className="text-3xl md:text-[36px] font-black tracking-wider uppercase mb-12 text-left">
          CATEGORIES
        </h2>

        {/* 📦 4-COLUMN RESPONSIVE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* CARD 1: MINI MAKERS (Highlighted) */}
          <CategoryCard
            title="MINI MAKERS"
            description="Where Creativity Meets Logic."
            isHighlighted={true}
            icon={
              <div className="w-16 h-16 rounded-full border-[4px] border-[#FFCC00] flex items-center justify-center font-black text-3xl text-[#FFCC00]">
                M
              </div>
            }
          />

          {/* CARD 2: JUNIOR INNOVATORS */}
          <CategoryCard
            title="JUNIOR INNOVATORS"
            description="Engineering & Strategy Fundamentals."
            icon={
              <svg className="w-16 h-16 text-[#FFCC00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            }
          />

          {/* CARD 3: YOUNG ENGINEERS */}
          <CategoryCard
            title="YOUNG ENGINEERS"
            description="Advanced Wireless & Autonomous Control."
            icon={
              <svg className="w-16 h-16 text-[#FFCC00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            }
          />

          {/* CARD 4: ROBO MINDS */}
          <CategoryCard
            title="ROBO MINDS"
            description="Elite Professional Sports & Robotics."
            icon={
              <svg className="w-16 h-16 text-[#FFCC00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            }
          />

        </div>
      </div>
    </section>
  );
};

/* 🛠️ REUSABLE CARD COMPONENT */
const CategoryCard: React.FC<CategoryCardProps> = ({ title, description, icon, isHighlighted }) => {
  return (
    <div
      className={`bg-[#141517] rounded-2xl p-8 flex flex-col justify-between items-start border transition-all duration-300 min-h-[340px] ${
        isHighlighted 
          ? "border-[#FFCC00]/80 shadow-[inset_0_0_15px_rgba(255,204,0,0.05)]" 
          : "border-zinc-800/80 hover:border-zinc-700"
      }`}
    >
      {/* Top Part: Icon & Typography */}
      <div className="w-full flex flex-col items-start text-left">
        {/* Icon Wrapper */}
        <div className="mb-6 select-none">
          {icon}
        </div>
        
        {/* Card Title */}
        <h3 className="text-white text-[20px] font-black tracking-wider uppercase mb-2 leading-tight">
          {title}
        </h3>
        
        {/* Card Description */}
        <p className="text-zinc-500 font-sans text-[13px] leading-relaxed tracking-wide">
          {description}
        </p>
      </div>

      {/* Bottom Part: Action Link */}
      <div className="mt-8 w-full text-left">
        <a 
          href="#" 
          className="inline-flex items-center text-[#FF4646] hover:text-[#E03535] font-black text-[12px] tracking-widest uppercase gap-2 group transition-colors"
        >
          LEARN MORE 
          <span className="transform transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </div>
  );
};

export default CategoriesSection;