"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal } from "lucide-react";

const BOOT_LOGS = [
  "MOUNTING ALI_GAMER_OS v2.6 ...",
  "SYNCING ARENAS: MLBB // VALORANT // DEAD BY DAYLIGHT",
  "CROSS-PLATFORM LINK: PC + MOBILE READY",
  "STATUS: OPEN MABAR LOBBY ONLINE",
];

export function BootPreloader() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyBooted = window.sessionStorage.getItem("ali_gamer_booted") === "1";

    if (prefersReduced || alreadyBooted) {
      const instantTimer = window.setTimeout(() => setShow(false), 0);
      return () => window.clearTimeout(instantTimer);
    }

    const step1 = window.setTimeout(() => setProgress(52), 220);
    const step2 = window.setTimeout(() => setProgress(86), 560);
    const step3 = window.setTimeout(() => setProgress(100), 880);
    const done = window.setTimeout(() => {
      window.sessionStorage.setItem("ali_gamer_booted", "1");
      setShow(false);
    }, 1180);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(step3);
      window.clearTimeout(done);
    };
  }, []);

  const handleSkip = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("ali_gamer_booted", "1");
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)" }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050A] px-6"
          role="dialog"
          aria-label="Ali Gamer System Initialization"
        >
          <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-70" />
          <div className="relative w-full max-w-md border border-cyan-400/30 bg-[#080D1A]/90 p-6 clip-chamfer shadow-[0_0_50px_rgba(0,240,255,0.18)]">
            <div className="mb-4 flex items-center justify-between text-xs font-mono text-cyan-300">
              <span className="inline-flex items-center gap-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                ALI_GAMER // BOOT SEQUENCE
              </span>
              <span>{progress}%</span>
            </div>

            <div className="mb-4 space-y-1.5 font-mono text-[11px] text-slate-300">
              {BOOT_LOGS.map((line, i) => (
                <div
                  key={line}
                  className={`transition-opacity duration-200 ${
                    progress >= (i + 1) * 24 ? "opacity-100" : "opacity-25"
                  }`}
                >
                  <span className="mr-2 text-cyan-400">&gt;</span>
                  {line}
                </div>
              ))}
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00F0FF] via-[#3B82F6] to-[#FF4655]"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleSkip}
                className="font-mono text-[11px] tracking-wider text-slate-400 underline-offset-4 hover:text-cyan-300 hover:underline focus:outline-none"
              >
                SKIP INTRO &rarr;
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
