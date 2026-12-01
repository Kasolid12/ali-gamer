"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Flame, ShieldCheck, Sparkles, Swords } from "lucide-react";
import { highlightGames, HighlightGame, HighlightGameId } from "@/data/games";
import { HighlightGameArt } from "@/components/fx/CyberArtworks";
import { TiltCard } from "@/components/fx/TiltCard";
import { cyberSound } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

interface HighlightGamesSectionProps {
  onSelectGameForRequest: (gameName: string, platform: "PC" | "Mobile" | "Crossplay") => void;
}

export function HighlightGamesSection({ onSelectGameForRequest }: HighlightGamesSectionProps) {
  const [activeId, setActiveId] = useState<HighlightGameId>("valorant");
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeGame =
    highlightGames.find((g) => g.id === activeId) ?? highlightGames[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".highlight-card-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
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

  const handleRequest = (game: HighlightGame) => {
    cyberSound.playClick();
    const mappedPlatform =
      game.platform === "Mobile"
        ? "Mobile"
        : game.platform === "PC"
        ? "PC"
        : "Crossplay";
    onSelectGameForRequest(game.shortName, mappedPlatform);
  };

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="relative z-10 overflow-hidden py-20 sm:py-28"
    >
      {/* Adaptive Spotlight Radial Glow based on selected highlight game */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 65% 50% at 50% 45%, ${activeGame.glowRgba}, transparent 72%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              MAIN ROTATION // 3 GAME HIGHLIGHT
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
              Arena Utama <span className="text-cyan-300">Ali Gamer</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Tiga game yang paling aktif dimainkan saat ini. Arahkan kursor atau pilih kartu
              untuk melihat atmosfer, gaya main, dan langsung ajukan slot mabar.
            </p>
          </div>

          {/* Quick Adaptive Spotlight Switcher */}
          <div className="flex flex-wrap gap-2">
            {highlightGames.map((game) => {
              const isSelected = game.id === activeId;
              return (
                <button
                  key={game.id}
                  type="button"
                  onMouseEnter={() => cyberSound.playHover()}
                  onClick={() => {
                    cyberSound.playClick();
                    setActiveId(game.id);
                  }}
                  aria-pressed={isSelected}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05050A] ${
                    isSelected
                      ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                      : "border-white/10 bg-[#0A0F1D]/70 text-slate-400 hover:border-white/25 hover:text-slate-200"
                  }`}
                  style={{
                    borderColor: isSelected ? game.accentHex : undefined,
                    color: isSelected ? game.accentHex : undefined,
                  }}
                >
                  {game.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Holographic Cards Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {highlightGames.map((game) => {
            const isActive = game.id === activeId;
            return (
              <div
                key={game.id}
                className="highlight-card-reveal rounded-xl focus-within:ring-2 focus-within:ring-cyan-300/70 focus-within:ring-offset-2 focus-within:ring-offset-[#05050A]"
                onFocus={() => setActiveId(game.id)}
              >
                <TiltCard
                  glowColor={game.glowRgba}
                  onMouseEnter={() => {
                    setActiveId(game.id);
                    cyberSound.playHover();
                  }}
                  className={`flex flex-col rounded-xl border bg-[#0A101E]/90 p-5 backdrop-blur-xl transition-all duration-300 ${
                    isActive
                      ? "shadow-[0_0_35px_rgba(0,0,0,0.6)]"
                      : "border-white/10 hover:border-white/25"
                  }`}
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-xl border transition-opacity duration-300"
                    style={{
                      borderColor: game.accentHex,
                      opacity: isActive ? 0.65 : 0.12,
                    }}
                  />

                  {/* Top Metadata Strip */}
                  <div className="relative z-10 mb-3 flex items-center justify-between">
                    <span
                      className="font-mono text-[11px] font-bold tracking-wider uppercase"
                      style={{ color: game.accentHex }}
                    >
                      {game.code}
                    </span>
                    <span className="rounded border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-200 uppercase">
                      {game.platform}
                    </span>
                  </div>

                  {/* Custom Animated SVG Promotional Key Art */}
                  <div className="relative z-10">
                    <HighlightGameArt gameId={game.id} />
                  </div>

                  {/* Game Info */}
                  <div className="relative z-10 mt-5 flex flex-1 flex-col">
                    <div className="mb-1 flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <Swords className="h-3.5 w-3.5" style={{ color: game.accentHex }} />
                      <span>{game.genre}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white">
                      {game.name}
                    </h3>
                    <p
                      className="mt-1 font-mono text-xs font-medium"
                      style={{ color: game.accentHex }}
                    >
                      {game.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {game.description}
                    </p>

                    {/* Favorite Modes */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {game.favoriteModes.map((mode) => (
                        <span
                          key={mode}
                          className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-200"
                        >
                          {mode}
                        </span>
                      ))}
                    </div>

                    {/* Playstyle & Telemetry Spec Box */}
                    <div className="mt-5 space-y-2 rounded-lg border border-white/10 bg-[#060A14]/80 p-3 text-xs">
                      <div className="flex items-start gap-2">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: game.secondaryHex }}
                        />
                        <span className="text-slate-300">{game.playstyle}</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px]">
                        <span className="text-slate-400">{game.telemetryStat.label}</span>
                        <span style={{ color: game.accentHex }} className="font-bold">
                          {game.telemetryStat.value}
                        </span>
                      </div>
                    </div>

                    {/* Action CTA */}
                    <button
                      type="button"
                      onClick={() => handleRequest(game)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 font-display text-xs font-bold tracking-wider text-[#05050A] uppercase clip-chamfer-sm transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05050A] cursor-pointer"
                      style={{
                        background: `linear-gradient(90deg, ${game.accentHex}, ${game.secondaryHex})`,
                      }}
                    >
                      <Sparkles className="h-4 w-4" />
                      Ajukan Mabar {game.shortName}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
