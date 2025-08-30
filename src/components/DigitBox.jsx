import React from "react";

// Neon/Glass utilities
const glass = "backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl";
const neon = "ring-1 ring-white/10";

const DigitBox = ({ value, active, dark = false }) => {
  return (
    <div className={`h-14 rounded-2xl ${dark ? 'dark-glass dark-ring' : `${glass} ${neon}`} grid place-items-center text-2xl font-black tracking-widest
      ${active ? "ring-2 ring-white/40 shadow-[0_0_30px_rgba(140,120,255,.4)]" : ""}
    `}>
      {value || <span className={dark ? "dark-text-muted" : "text-white/25"}>•</span>}
    </div>
  );
};

export default DigitBox;
