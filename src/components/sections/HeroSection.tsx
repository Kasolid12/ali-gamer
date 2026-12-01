"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  Copy,
  Gamepad2,
  Mail,
  Monitor,
  Radio,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/fx/BrandIcons";
import { siteConfig } from "@/config/site";
import { HeroArenaArt } from "@/components/fx/CyberArtworks";
import { MagneticButton } from "@/components/fx/MagneticButton";

interface HeroSectionProps {
  onCopy: (value: string, label: string) => void;
  copiedKey: string | null;
}

export function HeroSection({ onCopy, copiedKey }: HeroSectionProps) {
  return (
    <section id="top" className="relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Kinetic Copy & Direct Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status Pill */}
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/30 bg-[#0B1222]/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
                {siteConfig.status.badge}
              </span>
              <span className="hidden text-slate-600 sm:inline">|</span>
              <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                GRATIS • PC &amp; MOBILE
              </span>
            </div>

            {/* Kinetic Display Title */}
            <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
              OPEN MABAR BERSAMA{" "}
              <span className="bg-gradient-to-r from-[#00F0FF] via-[#60A5FA] to-[#FF4655] bg-clip-text text-transparent">
                ALI GAMER
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs tracking-[0.2em] text-amber-300/90 uppercase sm:text-sm">
              SQUAD UP &bull; ALL PC &amp; MOBILE ARENAS &bull; NO TOXIC LOBBY
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Cari teman mabar yang solid, komunikatif, dan tetap asik? Ali Gamer terbuka buat
              mabar <strong className="text-white">segala jenis game PC maupun Mobile</strong>.
              Saat ini lagi rutin gass di{" "}
              <span className="font-semibold text-amber-300">Mobile Legends</span>,{" "}
              <span className="font-semibold text-rose-400">Valorant</span>, dan{" "}
              <span className="font-semibold text-red-400">Dead by Daylight</span> — game lain
              juga sangat welcome!
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton href="#request-mabar" variant="primary">
                <Sparkles className="h-4 w-4" />
                Ajukan Mabar Sekarang
              </MagneticButton>
              <MagneticButton href="#highlights" variant="secondary">
                <Gamepad2 className="h-4 w-4" />
                Lihat 3 Game Highlight
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            {/* Prominent Instagram & Email Quick Bar */}
            <div className="mt-8 rounded-xl border border-white/10 bg-[#0A0F1D]/85 p-4 backdrop-blur-md">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Direct Connect Channels
                </span>
                <span className="font-mono text-[10px] text-cyan-300">
                  FAST RESPONSE VIA DM / EMAIL
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {/* Instagram Quick Chip */}
                <div className="flex items-center justify-between gap-2 rounded-lg border border-pink-500/25 bg-pink-500/5 px-3.5 py-2.5 transition hover:border-pink-400/50">
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-pink-500/15 text-pink-300">
                      <InstagramIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-pink-300/80 uppercase">
                        Instagram
                      </div>
                      <div className="truncate font-mono text-xs font-semibold text-white">
                        {siteConfig.contact.instagramHandle}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(siteConfig.contact.instagramHandle, "ig")}
                    aria-label="Salin akun Instagram Ali Gamer"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded border border-white/10 bg-white/5 px-2.5 font-mono text-[11px] text-slate-300 hover:border-pink-400/40 hover:text-white cursor-pointer"
                  >
                    {copiedKey === "ig" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Email Quick Chip */}
                <div className="flex items-center justify-between gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/5 px-3.5 py-2.5 transition hover:border-cyan-300/50">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-cyan-400/15 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-cyan-300/80 uppercase">
                        Email
                      </div>
                      <div className="truncate font-mono text-xs font-semibold text-white">
                        {siteConfig.contact.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => onCopy(siteConfig.contact.email, "email")}
                    aria-label="Salin alamat Email Ali Gamer"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded border border-white/10 bg-white/5 px-2.5 font-mono text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-white cursor-pointer"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Cyber Arena Artwork + Live Telemetry Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative space-y-4">
              <HeroArenaArt />

              {/* Live Lobby Telemetry Panel */}
              <div className="border border-cyan-400/25 bg-[#090F1E]/90 p-4 clip-chamfer backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                    <Radio className="h-4 w-4 text-emerald-400" />
                    LOBBY TELEMETRY // LIVE
                  </div>
                  <span className="rounded bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    {siteConfig.shortName}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 uppercase">
                      <Monitor className="h-3 w-3 text-cyan-400" />
                      <Smartphone className="h-3 w-3 text-amber-400" />
                      Platforms
                    </div>
                    <div className="mt-1 font-semibold text-white">Semua Game PC &amp; Mobile</div>
                  </div>
                  <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      Akses Lobby
                    </div>
                    <div className="mt-1 font-semibold text-emerald-300">
                      Komunitas Gratis
                    </div>
                  </div>
                  <div className="col-span-2 rounded-lg border border-white/5 bg-white/[0.03] p-2.5">
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      Rotasi Aktif Saat Ini
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <span className="rounded border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                        Mobile Legends
                      </span>
                      <span className="rounded border border-rose-500/35 bg-rose-500/10 px-2 py-0.5 font-mono text-[11px] text-rose-300">
                        Valorant
                      </span>
                      <span className="rounded border border-red-600/35 bg-red-600/10 px-2 py-0.5 font-mono text-[11px] text-red-300">
                        Dead by Daylight
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
