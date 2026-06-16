import React from "react";
import Hero from "./components/Hero";
import FoundingStory from "./components/FoundingStory";
import Pillars from "./components/Pillars";
import TrustedBy from "./components/TrustedBy";
import OurTeam from "./components/OurTeam";
import SectionDivider from "./components/SectionDivider";

export default function App() {
  return (
    <div className="bg-[#0d0d0d] text-white min-h-screen flex flex-col font-sans selection:bg-[#C8922A] selection:text-black">
      
      {/* Editorial Floating Header Bar */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0d0d0d]/80 backdrop-blur-md border-b border-neutral-900 px-6 py-4 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo with Premium Tracking */}
          <div className="flex items-center gap-3">
            <span className="font-serif italic text-[#C8922A] text-xl font-semibold tracking-wider">Zen Go</span>
            <div className="w-[1px] h-4 bg-neutral-800" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 uppercase hidden sm:inline">Chauffeur service</span>
          </div>

          {/* Quick status badge signaling Tokyo Presence */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#C8922A] font-semibold uppercase">
              TOKYO, JP (東京)
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="flex-1 w-full bg-[#0d0d0d]">
        {/* Section 1: Hero */}
        <Hero />
        
        <SectionDivider />

        {/* Section 2: Founding Story */}
        <FoundingStory />

        <SectionDivider />

        {/* Section 3: Pillars */}
        <Pillars />

        <SectionDivider />

        {/* Section 4: Trusted By (Clients) */}
        <TrustedBy />

        <SectionDivider />

        {/* Section 5: Our Team / Standards */}
        <OurTeam />
      </main>

      {/* Sophisticated Editorial Footer */}
      <footer className="bg-[#080808] border-t border-neutral-900/80 py-12 px-6 text-center text-xs md:text-sm text-neutral-500 font-sans tracking-wide">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="font-serif italic text-base text-[#C8922A]">Zen Go</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-neutral-400">
            <span>Premium English-Friendly Private Car Service Tokyo</span>
            <span className="hidden sm:inline text-neutral-800">•</span>
            <span>東京都公認ハイヤー・プライベートサービス</span>
          </div>
          <div className="h-[1px] w-20 bg-neutral-900 mx-auto my-4" />
          <p className="font-mono text-[10px] tracking-widest text-neutral-600">
            &copy; 2026 ZEN GO. ALL RIGHTS RESERVED. REGISTERED LICENSE CHAUFFEUR SERVICE IN JAPAN.
          </p>
        </div>
      </footer>

    </div>
  );
}
