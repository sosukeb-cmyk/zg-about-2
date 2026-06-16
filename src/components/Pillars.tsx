import React from "react";
import { motion } from "motion/react";
import { Cpu, Route, Heart } from "lucide-react";
import { pillarsData } from "../data";

export default function Pillars() {
  // Render corresponding lucide icon based on name
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "innovation":
        return <Cpu className="w-5 h-5 text-[#C8922A]" />;
      case "journey":
        return <Route className="w-5 h-5 text-[#C8922A]" />;
      case "hospitality":
        return <Heart className="w-5 h-5 text-[#C8922A]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#C8922A]" />;
    }
  };

  return (
    <section 
      id="pillars-section"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-transparent to-[#0d0d0d] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Centered label and heading */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="pillars-header">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1.5 h-[1px] bg-[#C8922A]" />
            <span className="text-xs font-mono tracking-[0.25em] text-[#C8922A] uppercase font-semibold">
              FOUNDING GUIDELINES
            </span>
            <div className="w-1.5 h-[1px] bg-[#C8922A]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-6">
            The Pillars of <span className="font-serif italic text-[#C8922A] ml-1">Zen Go</span>
          </h2>

          <p className="text-sm sm:text-base text-neutral-400 font-light leading-relaxed font-sans">
            Our brand is anchored in timeless Japanese hospitality. We combine premium comfort and flexible schedules at highly competitive, transparent rates.
          </p>
        </div>

        {/* 3 cards side by side */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="pillars-grid">
          {pillarsData.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative bg-[#121212] border border-neutral-800 hover:border-[#C8922A]/35 rounded-lg p-8 transition-all shadow-xl hover:shadow-[#C8922A]/5 overflow-hidden"
              id={`pillar-card-${pillar.id}`}
            >
              {/* Subtle top amber highlight glow bar */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8922A]/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-t" />

              {/* Top-left icon wrapped custom border */}
              <div 
                className="w-10 h-10 rounded-lg bg-neutral-900/80 border border-neutral-800 flex items-center justify-center mb-6 group-hover:border-[#C8922A]/50 transition-colors"
                id={`icon-box-${pillar.id}`}
              >
                {renderIcon(pillar.iconName)}
              </div>

              {/* English title */}
              <h3 className="text-lg md:text-xl font-medium text-white tracking-tight mb-1 group-hover:text-[#C8922A] transition-colors">
                {pillar.englishTitle}
              </h3>

              {/* Japanese subtitle beneath the title in a smaller gold/muted style */}
              <p className="text-xs text-[#C8922A]/70 font-sans tracking-wide mb-4">
                （{pillar.japaneseTitle}）
              </p>

              {/* Faint separator line */}
              <div className="h-[1px] w-full bg-neutral-800/60 my-4" />

              {/* Body text */}
              <p className="text-sm text-neutral-400 leading-relaxed font-sans font-light group-hover:text-neutral-300 transition-colors">
                {pillar.body}
              </p>

              {/* Premium numeric indicator */}
              <div 
                className="absolute bottom-4 right-6 text-neutral-900 font-mono text-3xl font-extrabold select-none select-none pointer-events-none group-hover:text-[#C8922A]/5 transition-colors"
                id={`numeric-${pillar.id}`}
              >
                {pillar.id}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
