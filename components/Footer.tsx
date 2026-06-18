"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface SponsorItemProps {
  logoName: string;
  subText: string;
  imageUrl?: string;
}

const FooterAndSponsors: React.FC = () => {
  return (
    <footer className="w-full bg-[#030303] text-white pt-20 pb-12 px-6 md:px-12 lg:px-20 font-['Orbitron',_sans-serif] border-t border-zinc-900/40">
      <div className="max-w-7xl mx-auto">
        
        {/* 🤝 SECTION 1: SPONSORS BLOCK */}
        <div className="mb-20">
          <h2 className="text-[20px] font-black tracking-widest uppercase mb-12 text-left text-white/90">
            SPONSORS
          </h2>

          {/* SPONSORS LOGO GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 items-center">
            <SponsorRow logoName="NIT DELHI" subText="NATIONAL INSTITUTE OF TECHNOLOGY" imageUrl="/images/F11.png" />
            <SponsorRow logoName="INDIAN BIT" subText="CYBERSECURITY SYSTEMS" imageUrl="/images/F1.png" />
            <SponsorRow logoName="NIT SILCHAR" subText="ROBOTICS ENGINEERING" imageUrl="/images/F2.png" />
            <SponsorRow logoName="ROBO COMPANY" subText="DELHIVERY ROBOTICS" imageUrl="/images/F3.png" />
            <SponsorRow logoName="IIT BOMBAY" subText="RESEARCH LABS" imageUrl="/images/F4.png" />
            <SponsorRow logoName="ROBO COMPANY" subText="GENERAL ROBOTICS" imageUrl="/images/F5.png" />
          </div>
        </div>

        {/* ➖ SEPARATOR LINE */}
        <hr className="border-zinc-800/60 my-10" />

        {/* 🗺️ SECTION 2: FOOTER LINKS & SOCIALS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-12 items-start">
          
          {/* QUICK LINKS COLUMN */}
          <div className="md:col-span-8">
            <h3 className="text-[14px] font-extrabold tracking-wider text-zinc-400 uppercase mb-6 text-left">
              QUICK LINKS
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-x-4 gap-y-3 max-w-md text-left font-sans text-[14px]">
              <div className="flex flex-col gap-3">
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">The Arena</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Episodes</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">National Rankings</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Programs</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Rulebooks</Link>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Join the Team</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Sponsorships</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Help Center</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Contact Us</Link>
                <Link href="#" className="text-zinc-500 hover:text-white transition-colors">Legal</Link>
              </div>
            </div>
          </div>

          {/* 📱 SOCIAL MEDIA NODES COL (MATCHED EXACTLY TO MOCKUP SCREENSHOT) */}
          <div className="md:col-span-4 flex flex-col items-start md:items-end w-full">
            <div className="w-full max-w-[240px] flex flex-col items-start md:items-end">
              <h3 className="text-[14px] font-extrabold tracking-wider text-zinc-400 uppercase mb-6 text-left md:text-right w-full">
                SOCIAL MEDIA
              </h3>
              
              <div className="flex items-center gap-6 justify-start md:justify-end text-zinc-400 w-full">
                
                {/* 📺 Youtube - Rounder-Square Outline Shape */}
                <a href="#" className="hover:text-white transition-colors" aria-label="Youtube">
                  <svg className="w-[30px] h-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="18" rx="6" ry="6"></rect>
                    <path d="m10 8 6 4-6 4V8z" fill="currentColor"></path>
                  </svg>
                </a>

                {/* 📸 Instagram - Pure Thick Border Squircle */}
                <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="6" ry="6"></rect>
                    <circle cx="12" cy="12" r="4"></circle>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="3"></line>
                  </svg>
                </a>

                {/* 👥 Facebook - Bold Filled Silhouette Circle */}
                <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                  </svg>
                </a>

                {/* 🐦 X / Twitter - Sleek Minimal Wireframe bird logo style */}
                <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                  <svg className="w-[28px] h-[28px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </a>

              </div>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

/* 🛠️ SUB-COMPONENT */
const SponsorRow: React.FC<SponsorItemProps> = ({ logoName, subText, imageUrl }) => {
  return (
    <div className="flex items-center gap-4 group cursor-pointer select-none">
      <div className="relative flex-shrink-0 w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center bg-black overflow-hidden transition-colors group-hover:border-zinc-700">
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={`${logoName} Logo`}
            fill
            sizes="56px"
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <svg className="w-7 h-7 text-zinc-400 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
      </div>

      <div className="flex flex-col text-left">
        <span className="text-white text-[15px] font-black tracking-widest uppercase transition-colors group-hover:text-zinc-300">
          {logoName}
        </span>
        <span className="font-sans text-[10px] text-zinc-500 font-medium uppercase tracking-wide mt-0.5">
          {subText.length > 24 ? `${subText.substring(0, 24)}...` : subText}
        </span>
      </div>
    </div>
  );
};

export default FooterAndSponsors;