"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Compass, Shield } from "lucide-react";
import { lobbyRules, questSteps } from "@/data/games";

gsap.registerPlugin(ScrollTrigger);

export function HowToJoinSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".quest-step-card", {
        x: -24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-to-join"
      ref={sectionRef}
      className="relative z-10 border-y border-white/10 bg-[#070B15]/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: 4-Step Quest Progression */}
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              <Compass className="h-3.5 w-3.5" />
              QUEST PROGRESSION // CARA IKUT MABAR
            </div>
            <h2 className="font-display text-3xl font-bold text-white uppercase sm:text-4xl">
              4 Langkah Masuk <span className="text-cyan-300">Lobby Ali Gamer</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              Proses simpel tanpa ribet. Cukup tentukan game, kirim tiket atau hubungi langsung
              via Instagram/Email, lalu siap terjun ke arena.
            </p>

            <div className="mt-8 space-y-4">
              {questSteps.map((item) => (
                <div
                  key={item.step}
                  className="quest-step-card flex gap-4 rounded-xl border border-white/10 bg-[#0A1120]/90 p-4 backdrop-blur-md transition hover:border-cyan-400/40"
                >
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center border border-cyan-400/40 bg-cyan-400/10 font-display text-lg font-bold text-cyan-300 clip-chamfer-sm">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-amber-300 uppercase">
                      {item.code}
                    </div>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: House Rules / Lobby Etiquette */}
          <div className="lg:col-span-5">
            <div className="h-full border border-rose-500/25 bg-[#0A0E1B]/95 p-6 clip-chamfer backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-rose-300 uppercase">
                      LOBBY PROTOCOL
                    </div>
                    <h3 className="font-display text-xl font-bold text-white uppercase">
                      Aturan &amp; Vibe Mabar
                    </h3>
                  </div>
                </div>
                <span className="rounded border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  VERIFIED
                </span>
              </div>

              <div className="space-y-4">
                {lobbyRules.map((rule) => (
                  <div
                    key={rule.title}
                    className="rounded-lg border border-white/10 bg-white/[0.025] p-3.5"
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-white">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                        {rule.title}
                      </span>
                      <span className="font-mono text-[10px] text-cyan-300/80">{rule.tag}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300">{rule.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-4 font-mono text-xs text-cyan-200">
                &ldquo;Tujuan utama mabar bareng Ali Gamer: menang jadi bonus, kompak &amp; seru
                bareng adalah prioritas.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
