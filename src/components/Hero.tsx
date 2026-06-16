import React from "react";
import { motion } from "motion/react";
import { heroData } from "../data";

// Correct path to the generated Tokyo background image
const tokyoBg = "/src/assets/images/tokyo_night_skyline_1781514674155.jpg";

export default function Hero() {
  return (
    <section 
      id="hero-section"
      className="relative min-h-[92vh] flex items-center justify-start overflow-hidden bg-[#0a0a0a] pt-24 pb-20 md:py-28"
    >
      {/* Background Image with Cinematic Dusk overlay */}
      <div className="absolute inset-0 z-0">
        <canvas className="absolute inset-0 bg-[#0d0d0d] hidden" />
        <img
          src={tokyoBg}
          alt="Tokyo Night Skyline with glows and lights"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.7] contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        {/* Dark Red-Black and bottom-darkening overlay */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#140507]/95 via-[#0d0d0d]/90 to-transparent" 
          id="left-overlay"
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent" 
          id="bottom-overlay"
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8 flex flex-col items-start text-left">
          {/* Spaced Gold Label using Premium Monospace/Fira look */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
            id="hero-story-label"
          >
            <span className="w-1.5 h-1.5 bg-[#C8922A] rounded-full transform rotate-45" />
            <span className="text-xs md:text-sm font-mono tracking-[0.25em] text-[#C8922A] font-semibold uppercase">
              {heroData.label}
            </span>
          </motion.div>

          {/* Headline - serif font style, 2-3 lines */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.08] mb-8"
            id="hero-headline"
          >
            {heroData.titlePart1}
            <span className="block mt-2 text-[#D94F1E]">
              {heroData.titlePart2}
            </span>
            <span className="block text-[#D94F1E]">
              {heroData.titlePart3}
            </span>
          </motion.h1>

          {/* Underline decorative bar */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] w-32 bg-gradient-to-r from-[#C8922A] to-transparent origin-left mb-8"
          />

          {/* Subtitle paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed font-sans"
            id="hero-subtitle"
          >
            {heroData.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
