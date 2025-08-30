import React from "react";

// Neon/Glass utilities
const glass = "backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl";
const neon = "ring-1 ring-white/10";

const StatCard = ({ icon, title, value, hint, dark = false }) => {
  return (
    <div className={`rounded-2xl p-4 ${dark ? 'dark-glass dark-ring' : `${glass} ${neon}`}`}>
      <div className={`flex items-center gap-2 text-sm mb-1 ${dark ? 'dark-text-secondary' : 'text-white/75'}`}>
        {icon} <span>{title}</span>
      </div>
      <div className={`text-2xl font-bold ${dark ? 'dark-text-primary' : ''}`}>{value}</div>
      <div className={`text-[11px] mt-1 ${dark ? 'dark-text-muted' : 'text-white/50'}`}>{hint}</div>
    </div>
  );
};

export default StatCard;
