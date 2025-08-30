import React, { useMemo } from "react";
import { formatPrice, last3 } from "../utils/helpers";

// Neon/Glass utilities
const glass = "backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl";
const neon = "ring-1 ring-white/10";

const PriceCard = ({ label, price, loading, dark = false }) => {
  const formattedPrice = useMemo(() =>
    formatPrice(price), [price]
  );

  return (
    <div className={`rounded-2xl p-4 ${dark ? 'dark-glass dark-ring' : `${glass} ${neon}`}`}>
      <div className="flex items-center justify-between mb-1">
        <div className={`text-sm ${dark ? 'dark-text-secondary' : 'text-white/70'}`}>{label}</div>
        <div className={`text-[10px] ${dark ? 'dark-text-muted' : 'text-white/45'}`}>
          {loading ? "updating…" : "live"}
        </div>
      </div>
      <div className={`text-2xl font-extrabold tracking-tight ${dark ? 'dark-text-primary' : ''}`}>{formattedPrice}</div>
      <div className={`text-[11px] mt-1 ${dark ? 'dark-text-muted' : 'text-white/50'}`}>
        tail: {price ? last3(price) : "—"}
      </div>
    </div>
  );
};

export default PriceCard;
