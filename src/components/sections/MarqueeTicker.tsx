"use client";

import React from "react";
import { marqueeItems } from "@/data/games";

export function MarqueeTicker() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-cyan-400/20 bg-[#080D1A]/90 py-3">
      {/* Primary Track */}
      <div className="animate-marquee flex items-center gap-8">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-display text-sm font-bold tracking-[0.18em] text-slate-200 uppercase">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-cyan-400 shadow-[0_0_8px_#00F0FF]" />
          </div>
        ))}
      </div>

      {/* Reverse Subtle Sub-Track */}
      <div className="animate-marquee-reverse mt-1.5 flex items-center gap-8 opacity-65">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={`rev-${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-[11px] tracking-[0.22em] text-cyan-300 uppercase">
              {"// "}{item}
            </span>
            <span className="h-1 w-1 rounded-full bg-rose-400" />
          </div>
        ))}
      </div>
    </div>
  );
}
