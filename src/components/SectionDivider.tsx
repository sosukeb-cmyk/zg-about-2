import React from "react";

export default function SectionDivider() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-center">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C8922A]/30 to-transparent"></div>
      <div className="mx-4 flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-[#C8922A]/40 transform rotate-45"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-[#C8922A] transform rotate-45"></div>
        <div className="w-2 h-2 rounded-full bg-[#C8922A]/40 transform rotate-45"></div>
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#C8922A]/30 to-transparent"></div>
    </div>
  );
}
