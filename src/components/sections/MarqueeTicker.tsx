"use client";

import React from "react";
import { marqueeItems } from "@/data/games";

function MarqueeLane({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      className={`flex items-center gap-8 ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      }`}
    >
      {[...marqueeItems, ...marqueeItems].map((item, idx) => (
        <div
          key={`${reverse ? "rev" : "fwd"}-${item}-${idx}`}
          className="flex shrink-0 items-center gap-8"
        >
          <span
            className={
              reverse
                ? "font-mono text-[11px] tracking-[0.22em] text-cyan-300 uppercase"
                : "font-display text-sm font-bold tracking-[0.18em] text-slate-200 uppercase"
            }
          >
            {reverse ? "// " : ""}
            {item}
          </span>
          <span
            className={
              reverse
                ? "h-1 w-1 rounded-full bg-rose-400"
                : "h-1.5 w-1.5 rotate-45 bg-cyan-400 shadow-[0_0_8px_#00F0FF]"
            }
          />
        </div>
      ))}
    </div>
  );
}

export function MarqueeTicker() {
  return (
    <div className="relative z-10 overflow-hidden py-10 sm:py-14">
      <p className="sr-only">
        Open mabar untuk Mobile Legends, Valorant, Dead by Daylight, dan semua game PC maupun
        Mobile. No toxic, fun dan push rank.
      </p>

      {/* Angled cyber ribbon with two counter-moving lanes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-x-0 top-1/2 h-32 -translate-y-1/2 bg-[radial-gradient(ellipse_70%_100%_at_50%_50%,rgba(0,240,255,0.12),transparent_70%)]" />
      </div>

      <div
        aria-hidden="true"
        className="relative -ml-[6%] w-[112%] -rotate-[1.8deg] border-y border-cyan-400/25 bg-[#070C18]/95 shadow-[0_18px_60px_rgba(0,0,0,0.55)]"
      >
        <div className="border-b border-cyan-400/15 bg-gradient-to-r from-[#0A1222] via-[#080D1A] to-[#130A14] py-3.5">
          <MarqueeLane />
        </div>

        <div className="bg-gradient-to-r from-[#0B0A16] via-[#080D1A] to-[#071420] py-2.5 opacity-90">
          <MarqueeLane reverse />
        </div>

        {/* HUD edge highlights */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent" />
      </div>
    </div>
  );
}
