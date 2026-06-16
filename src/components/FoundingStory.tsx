import React from "react";
import { motion } from "motion/react";
import { foundingStoryData } from "../data";

const zenGardenImg = "/src/assets/images/zen_rock_garden_1781514691089.jpg";

export default function FoundingStory() {
  return (
    <section 
      id="founding-story"
      className="py-24 bg-[#0d0d0d] relative overflow-hidden"
    >
      {/* Decorative background grid effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#C8922A/0.02_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Zen Rock Garden Image */}
          <div className="grid-cols-1 lg:col-span-5 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative group rounded-lg overflow-hidden border border-neutral-800 p-2 bg-[#141414] shadow-2xl w-full max-w-lg aspect-square lg:aspect-[4/5]"
              id="founding-image-wrapper"
            >
              <div className="relative w-full h-full overflow-hidden rounded-md">
                <img
                  src={zenGardenImg}
                  alt="Zen rock garden, representing simplicity, precision, and tranquility"
                  className="w-full h-full object-cover object-center filter grayscale-[10%] brightness-[0.85] group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Kiyomizu-dera inspired dark caption tag */}
                <div 
                  className="absolute bottom-4 right-4 bg-black/85 backdrop-blur-sm border border-neutral-800 text-[10px] md:text-xs text-neutral-300 font-mono tracking-widest uppercase px-3.5 py-1.5 rounded"
                  id="kiyo-caption"
                >
                  KIYOMIZU-DERA INSPIRED
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Founder's Story Details */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            
            {/* Top-left label row */}
            <div className="flex flex-wrap items-center gap-4 mb-4" id="founding-label-row">
              <span className="text-xs font-mono tracking-[0.2em] text-[#C8922A] font-semibold uppercase">
                {foundingStoryData.labelEn}
              </span>
              <div className="h-[1px] w-8 bg-[#C8922A]/40" />
              <span className="text-sm font-sans text-neutral-400 font-light tracking-wide">
                {foundingStoryData.labelJa}
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              {foundingStoryData.title}
            </h2>

            {/* Short gold horizontal rule */}
            <div className="h-[2px] w-14 bg-[#C8922A] mb-8" />

            {/* Three paragraphs */}
            <div className="space-y-6 text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-8">
              {foundingStoryData.paragraphs.map((p, idx) => (
                <p key={idx} className="font-sans">
                  {p}
                </p>
              ))}
            </div>

            {/* Subtle callout card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#121212] border-l-[3px] border-[#C8922A] p-5 rounded-r shadow-md"
              id="founding-callout"
            >
              <h4 className="text-xs font-mono tracking-[0.15em] text-[#C8922A] font-medium mb-2 uppercase">
                {foundingStoryData.callout.label}
              </h4>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                {foundingStoryData.callout.text}
              </p>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
