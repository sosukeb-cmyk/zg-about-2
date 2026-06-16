import React from "react";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { teamData } from "../data";

const chauffeurImg = "/src/assets/images/japanese_chauffeur_1781514706969.jpg";

export default function OurTeam() {
  return (
    <section 
      id="our-team"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Decorative vertical gold hairline */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#C8922A]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Team description */}
          <div className="lg:col-span-5 flex flex-col items-start" id="team-info-col">
            <div className="flex items-center gap-3 mb-4" id="team-label-box">
              <span className="w-1.5 h-1.5 bg-[#C8922A]" />
              <span className="text-xs font-mono tracking-[0.25em] text-[#C8922A] uppercase font-semibold">
                {teamData.label}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              {teamData.titlePart1} <br />
              <span className="text-[#D94F1E]">{teamData.titlePart2}</span>
            </h2>

            <div className="h-[2px] w-12 bg-[#C8922A] mb-8" />

            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed font-sans mb-4">
              {teamData.body}
            </p>
          </div>

          {/* Right Column: Chauffeur Portrait + Driver Standards Side-by-Side Cards */}
          <div className="lg:col-span-7 flex justify-center" id="team-display-col">
            <div className="flex flex-col sm:flex-row items-stretch gap-6 md:gap-8 w-full max-w-2xl">
              
              {/* Driver Standards Checklist Card */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="flex-1 bg-[#121212] border border-neutral-850 rounded-lg overflow-hidden flex flex-col shadow-xl"
                id="driver-standards-card"
              >
                {/* Gold/amber header bar at the top */}
                <div className="bg-[#C8922A] px-5 py-3.5 flex items-center justify-between" id="standards-header-bar">
                  <span className="text-white font-mono text-sm tracking-widest uppercase font-semibold">
                    {teamData.standardsTitle}
                  </span>
                  <div className="w-1.5 h-1.5 bg-black/40 rounded-full" />
                </div>

                {/* Checklist options */}
                <ul className="p-6 space-y-4 flex-1 flex flex-col justify-center" id="standards-list">
                  {teamData.standards.map((standard, i) => (
                    <li key={i} className="flex items-start gap-4 text-left">
                      <div className="rounded-full bg-[#C8922A]/10 border border-[#C8922A]/30 p-1 flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 text-[#C8922A]" strokeWidth={3} />
                      </div>
                      <span className="text-xs sm:text-sm text-neutral-200 font-sans tracking-wide">
                        {standard}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Portrait Chauffeur Photo */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="w-full sm:w-56 md:w-64 aspect-[3/4] rounded-lg overflow-hidden border border-neutral-800 bg-[#121212] p-1.5 shadow-xl group"
                id="chauffeur-photo-container"
              >
                <div className="w-full h-full rounded overflow-hidden relative">
                  <img
                    src={chauffeurImg}
                    alt="Professional Japanese male chauffeur in elegant suit"
                    className="w-full h-full object-cover object-center filter grayscale-[5%] group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark gradient overlay inside the photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
