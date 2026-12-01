"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Monitor, PlusCircle, Search, Smartphone, Sparkles } from "lucide-react";
import { universeGames, UniverseGame } from "@/data/games";
import { cyberSound } from "@/lib/sound";

type FilterOption = "All" | "PC" | "Mobile" | "Crossplay";

interface AllGamesSectionProps {
  onSelectGameForRequest: (gameName: string, platform: "PC" | "Mobile" | "Crossplay") => void;
}

const FILTER_TABS: { value: FilterOption; label: string }[] = [
  { value: "All", label: "Semua Platform" },
  { value: "PC", label: "PC Games" },
  { value: "Mobile", label: "Mobile Games" },
  { value: "Crossplay", label: "Crossplay" },
];

export function AllGamesSection({ onSelectGameForRequest }: AllGamesSectionProps) {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [query, setQuery] = useState("");

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return universeGames.filter((game) => {
      const matchesPlatform = filter === "All" || game.platform === filter;
      const matchesQuery =
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.genre.toLowerCase().includes(q) ||
        game.vibe.toLowerCase().includes(q);
      return matchesPlatform && matchesQuery;
    });
  }, [filter, query]);

  const handlePickGame = (game: UniverseGame) => {
    cyberSound.playClick();
    onSelectGameForRequest(game.name, game.platform);
  };

  return (
    <section id="all-games" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              <Globe className="h-3.5 w-3.5" />
              CROSS-PLATFORM UNIVERSE
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              Terima Mabar <span className="text-cyan-300">Segala Game PC &amp; Mobile</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Selain 3 game highlight di atas, Ali Gamer sangat terbuka untuk mabar game lain.
              Pilih game di bawah atau ajukan judul game favoritmu sendiri!
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari game atau genre..."
              aria-label="Cari game PC atau Mobile"
              className="w-full rounded-lg border border-white/15 bg-[#0A101E]/90 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Animated Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => {
                  cyberSound.playClick();
                  setFilter(tab.value);
                }}
                className={`relative rounded-lg px-4 py-2 font-mono text-xs font-semibold transition cursor-pointer ${
                  active ? "text-[#05050A]" : "border border-white/10 bg-[#0A101E]/70 text-slate-300 hover:border-cyan-400/40"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="universeFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#3B82F6]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Game Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game) => (
              <motion.button
                key={game.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.22 }}
                onMouseEnter={() => cyberSound.playHover()}
                onClick={() => handlePickGame(game)}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A101E]/80 p-4 text-left backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-[#0E172B] cursor-pointer"
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                      {game.platform === "PC" ? (
                        <Monitor className="h-3 w-3" />
                      ) : game.platform === "Mobile" ? (
                        <Smartphone className="h-3 w-3" />
                      ) : (
                        <Globe className="h-3 w-3" />
                      )}
                      {game.platform}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">{game.genre}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300">
                    {game.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{game.vibe}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px] text-cyan-300/80 group-hover:text-cyan-300">
                  <span>Ajak Main Game Ini</span>
                  <span>&rarr;</span>
                </div>
              </motion.button>
            ))}

            {/* Special Custom Any-Game Request Card */}
            <motion.button
              key="custom-request-card"
              layout
              type="button"
              onMouseEnter={() => cyberSound.playHover()}
              onClick={() => {
                cyberSound.playClick();
                onSelectGameForRequest("", filter === "All" ? "PC" : filter);
              }}
              className="flex flex-col justify-between rounded-xl border border-dashed border-cyan-400/45 bg-gradient-to-br from-cyan-500/10 via-[#0B1325] to-rose-500/10 p-4 text-left transition hover:border-cyan-300 hover:brightness-110 cursor-pointer"
            >
              <div>
                <div className="mb-2.5 inline-flex items-center gap-1.5 rounded bg-cyan-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  CUSTOM REQUEST
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Game Kamu Belum Ada di List?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Steam, Epic, Riot, atau game Mobile apa pun — langsung tulis judulnya di
                  Ticket Builder untuk janjian mabar!
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                <PlusCircle className="h-4 w-4" />
                Request Game Bebas &rarr;
              </div>
            </motion.button>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
