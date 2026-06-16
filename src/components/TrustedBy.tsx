import React from "react";
import { clientCompanies, publicOrganizations } from "../data";

// Custom premium vector stylized logos for the clients (fully responsive, elegant desaturated treatment)
export default function TrustedBy() {
  return (
    <section 
      id="trusted-by"
      className="py-20 bg-[#0d0d0d] border-t border-b border-neutral-900"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header summary */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="trusted-header">
          <span className="text-xs font-mono tracking-[0.25em] text-[#C8922A] uppercase font-semibold block mb-4">
            TRUSTED BY
          </span>
          <p className="text-sm md:text-base text-neutral-400 font-sans tracking-wide">
            Proudly serving global brands, public institutions, and diplomatic organizations.
          </p>
        </div>

        {/* Surface Panel band with slightly lighter dark background */}
        <div className="bg-[#121212]/50 border border-neutral-900 rounded-xl p-8 md:p-12 space-y-16" id="trusted-panel">
          
          {/* Row 1: General Companies */}
          <div>
            <div className="flex items-center gap-3 mb-6" id="row-1-header">
              <span className="text-xs font-mono tracking-widest text-[#C8922A] uppercase font-medium">
                General Companies
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-neutral-800 to-transparent" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-65 hover:opacity-100 transition-opacity duration-300">
              
              {/* Alibaba logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-alibaba">
                <svg className="w-28 h-8 text-neutral-400 font-sans" viewBox="0 0 120 30" fill="currentColor">
                  <path d="M12 20c0 1.2-.5 2.1-1.5 2.5s-2.1.2-3-.3l-.5-.3v.5c0 .3-.1.6-.3.8-.2.2-.5.3-.8.3h-.5c-.6 0-1-.4-1-1v-8.5c0-.6.4-1 1-1h.5c.3 0 .6.1.8.3.2.2.3.5.3.8v4.5c.8-.5 1.8-.7 2.7-.5s1.6.8 2 1.8c.3.6.3 1.2.3 1.8z" className="opacity-40" />
                  <text x="5" y="21" className="font-bold tracking-tight text-xs uppercase" fill="currentColor">Alibaba</text>
                  <text x="64" y="21" className="text-[10px] lowercase text-[#C8922A]" fill="currentColor">.com</text>
                  <path d="M85 10c0-2 4-3 10-1v12c-6 2-10 1-10-1V10z" className="opacity-30" fill="currentColor" />
                </svg>
              </div>

              {/* McLaren logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-mclaren">
                <div className="flex items-center gap-1 font-sans font-extrabold tracking-tight text-sm uppercase text-neutral-300">
                  <span>McLaren</span>
                  <svg className="w-3.5 h-3 text-[#C8922A]" viewBox="0 0 10 10" fill="currentColor">
                    <path d="M0 8h2l4-6L10 8H8l-3-4z" />
                  </svg>
                </div>
              </div>

              {/* Majorel logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-majorel">
                <div className="flex items-center gap-1 font-sans text-sm tracking-widest text-neutral-300 lowercase">
                  <span className="font-semibold text-neutral-200">majorel</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8922A]" />
                </div>
              </div>

              {/* Lenovo logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-lenovo">
                <div className="border border-neutral-700 px-3.5 py-1 text-xs uppercase tracking-wider text-neutral-300 font-mono font-medium bg-neutral-900/40">
                  Lenovo
                </div>
              </div>

              {/* Porsche logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-porsche">
                <span className="font-serif text-xs md:text-sm tracking-[0.25em] font-semibold text-neutral-300 uppercase">
                  PORSCHE
                </span>
              </div>

              {/* Emirates logo */}
              <div className="flex flex-col items-center justify-center p-2 text-center" id="logo-emirates">
                <span className="font-serif italic text-sm md:text-base font-bold tracking-wide text-neutral-300">
                  Emirates
                </span>
              </div>

            </div>
          </div>

          {/* Row 2: Public Offices & Organizations */}
          <div>
            <div className="flex items-center gap-3 mb-6" id="row-2-header">
              <span className="text-xs font-mono tracking-widest text-[#C8922A] uppercase font-medium">
                Public Offices & Organizations
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-neutral-800 to-transparent" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-start justify-items-center">
              
              {/* Embassy of Malaysia */}
              <div className="flex flex-col items-center text-center space-y-3.5 group" id="office-malaysia">
                {/* Malaysia Flag Representation */}
                <div className="w-24 h-14 bg-neutral-900 border border-neutral-850 rounded overflow-hidden shadow-lg transition-transform group-hover:scale-102 flex flex-col relative">
                  {/* Top stripes */}
                  <div className="w-full flex-1 flex flex-col">
                    {[...Array(7)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-[4px] w-full ${i % 2 === 0 ? "bg-red-700/80" : "bg-white/80"}`} 
                      />
                    ))}
                  </div>
                  {/* Bottom stripes */}
                  <div className="absolute inset-0 flex flex-col">
                    {[...Array(14)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-[4px] w-full ${i % 2 === 0 ? "bg-red-700/80" : "bg-white/80"}`} 
                      />
                    ))}
                  </div>
                  {/* Blue canton quadrant */}
                  <div className="absolute top-0 left-0 w-[45%] h-[50%] bg-[#081e3f] flex items-center justify-center">
                    {/* Stylized crescent & star */}
                    <div className="relative w-4 h-4 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400 absolute left-0.5" />
                      <div className="w-2 h-2 rounded-full bg-[#081e3f] absolute left-1.5" />
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full absolute right-0.5" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-sans text-neutral-400 font-light pointer-events-none">マレーシア大使館</p>
                  <p className="text-xs text-neutral-200 font-medium font-sans tracking-wide mt-0.5">Embassy of Malaysia</p>
                </div>
              </div>

              {/* Embassy of China */}
              <div className="flex flex-col items-center text-center space-y-3.5 group" id="office-china">
                {/* China Flag Representation */}
                <div className="w-24 h-14 bg-neutral-900 border border-neutral-850 rounded overflow-hidden shadow-lg transition-transform group-hover:scale-102 flex relative">
                  {/* Red background */}
                  <div className="absolute inset-0 bg-[#bd2122]/90" />
                  {/* Stars area */}
                  <div className="absolute top-1.5 left-2.5 flex items-start gap-0.5">
                    {/* Main star */}
                    <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                    {/* 4 small stars */}
                    <div className="flex flex-col gap-[1px]">
                      <svg className="w-1 h-1 text-yellow-400 opacity-90" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      <svg className="w-1 h-1 text-yellow-400 opacity-90" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      <svg className="w-1 h-1 text-yellow-400 opacity-90" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      <svg className="w-1 h-1 text-yellow-400 opacity-90" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-sans text-neutral-400 font-light pointer-events-none">中国大使館</p>
                  <p className="text-xs text-neutral-200 font-medium font-sans tracking-wide mt-0.5">Embassy of China</p>
                </div>
              </div>

              {/* NBA */}
              <div className="flex flex-col items-center text-center space-y-3.5 group" id="office-nba">
                {/* NBA Logo Representation */}
                <div className="w-24 h-14 bg-neutral-900 border border-neutral-850 rounded overflow-hidden shadow-lg transition-transform group-hover:scale-102 flex items-center justify-center p-2">
                  <div className="flex h-10 w-6 items-stretch border border-neutral-800 rounded-sm overflow-hidden text-[6px] font-extrabold relative">
                    <div className="w-[45%] bg-[#081e3f]/90" />
                    <div className="w-[10%] bg-neutral-100" />
                    <div className="w-[45%] bg-[#bd2122]/90" />
                    <div className="absolute inset-x-0 top-3 flex items-center justify-center">
                      {/* Dribbling player path */}
                      <div className="w-2.5 h-4 bg-white rounded-full opacity-90 border-r border-neutral-400" />
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest text-neutral-200 ml-2">NBA</span>
                </div>
                <div>
                  <p className="text-[11px] font-sans text-neutral-400 font-light pointer-events-none">NBA</p>
                  <p className="text-xs text-neutral-200 font-medium font-sans tracking-wide mt-0.5">NBA</p>
                </div>
              </div>

              {/* Embassy of Bangladesh */}
              <div className="flex flex-col items-center text-center space-y-3.5 group" id="office-bangladesh">
                {/* Bangladesh Flag Representation */}
                <div className="w-24 h-14 bg-neutral-900 border border-neutral-850 rounded overflow-hidden shadow-lg transition-transform group-hover:scale-102 flex items-center justify-center relative">
                  {/* Green field */}
                  <div className="absolute inset-0 bg-[#006a4e]/95" />
                  {/* Red circle */}
                  <div className="w-6 h-6 rounded-full bg-[#f42a41]/90 absolute left-[35%] transform translate-x-1" />
                </div>
                <div>
                  <p className="text-[11px] font-sans text-neutral-400 font-light pointer-events-none">バングラデシュ大使館</p>
                  <p className="text-xs text-neutral-200 font-medium font-sans tracking-wide mt-0.5">Embassy of Bangladesh</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
