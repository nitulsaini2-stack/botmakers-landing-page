"use client";

import React, { useState } from "react";

const JoinEcosystem: React.FC = () => {
  return (
    <section className="relative w-full bg-[#030303] text-white py-24 px-6 md:px-12 lg:px-20 font-['Orbitron',_sans-serif] overflow-hidden">
      
      {/* 🧬 AMBIENT NEON GLOW BACKDROP */}
      <div className="absolute left-1/2 bottom-[-20%] -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#FF4646]/5 blur-[120px] pointer-events-none select-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* 🎯 SECTION HEADER */}
        <h2 className="text-2xl md:text-[36px] font-black tracking-wider uppercase mb-16 text-left leading-tight">
          JOIN THE ECOSYSTEM
        </h2>

        {/* 📦 FORM CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          
          {/* CARD 1: BECOME A JUDGE */}
          <EcosystemFormCard 
            title="BECOME A JUDGE" 
            type="judge"
          />

          {/* CARD 2: VOLUNTEER */}
          <EcosystemFormCard 
            title="VOLUNTEER" 
            type="volunteer"
          />

          {/* CARD 3: COMMUNITY MEMBER */}
          <EcosystemFormCard 
            title="COMMUNITY MEMBER" 
            type="community"
          />

        </div>
      </div>
    </section>
  );
};

/* 🛠️ REUSABLE FORM CARD COMPONENT */
interface FormCardProps {
  title: string;
  type: string;
}

const EcosystemFormCard: React.FC<FormCardProps> = ({ title, type }) => {
  // Input fields state management
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    enroll: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Submitting ${type} form data:`, formData);
    // Yahan aap apni API call integrate kar sakte hain
  };

  return (
    <div className="w-full bg-[#0d0e10] border border-zinc-800/70 rounded-xl p-6 md:p-8 shadow-xl transition-all duration-300 hover:border-zinc-700">
      
      {/* CARD TITLE */}
      <h3 className="text-[16px] md:text-[18px] font-black tracking-wider uppercase mb-8 text-left text-zinc-100">
        {title}
      </h3>

      {/* REGISTRATION FORM */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        {/* NAME INPUT */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-[#15161a] border border-zinc-800/80 rounded-lg py-3 px-4 font-sans text-[14px] text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
            required
          />
        </div>

        {/* LOCATION INPUT */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full bg-[#15161a] border border-zinc-800/80 rounded-lg py-3 px-4 font-sans text-[14px] text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
            required
          />
        </div>

        {/* ENROLL INPUT */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Enroll"
            value={formData.enroll}
            onChange={(e) => setFormData({ ...formData, enroll: e.target.value })}
            className="w-full bg-[#15161a] border border-zinc-800/80 rounded-lg py-3 px-4 font-sans text-[14px] text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
            required
          />
        </div>

        {/* SUBMIT BUTTON (Matches exact coral glow color) */}
        <button
          type="submit"
          className="w-full mt-4 bg-[#FF4F4F] hover:bg-[#ff3b3b] text-white font-extrabold text-[14px] tracking-widest uppercase py-3.5 px-4 rounded-lg transition-all duration-300 shadow-[0_4px_20px_rgba(255,79,79,0.15)] hover:shadow-[0_4px_25px_rgba(255,79,79,0.3)] active:scale-[0.99]"
        >
          SIGN UP
        </button>

      </form>
    </div>
  );
};

export default JoinEcosystem;