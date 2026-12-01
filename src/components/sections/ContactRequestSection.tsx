"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  Send,
  Sparkles,
  Ticket,
} from "lucide-react";
import { InstagramIcon } from "@/components/fx/BrandIcons";
import { siteConfig } from "@/config/site";
import { cyberSound } from "@/lib/sound";

export interface MabarRequestFormState {
  playerName: string;
  platform: "PC" | "Mobile" | "Crossplay";
  gameName: string;
  inGameId: string;
  mode: "Fun / Santai" | "Push Rank" | "Custom Room";
  scheduleNote: string;
}

interface ContactRequestSectionProps {
  form: MabarRequestFormState;
  setForm: React.Dispatch<React.SetStateAction<MabarRequestFormState>>;
  onCopy: (value: string, label: string) => void;
  copiedKey: string | null;
}

const QUICK_GAMES: { name: string; platform: "PC" | "Mobile" | "Crossplay" }[] = [
  { name: "Mobile Legends", platform: "Mobile" },
  { name: "Valorant", platform: "PC" },
  { name: "Dead by Daylight", platform: "Crossplay" },
];

export function ContactRequestSection({
  form,
  setForm,
  onCopy,
  copiedKey,
}: ContactRequestSectionProps) {
  const [ticketCode, setTicketCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const formattedTicketText = [
    `=== OPEN MABAR TICKET [${ticketCode ?? "DRAFT"}] ===`,
    `Nama / Panggilan : ${form.playerName || "-"}`,
    `Platform         : ${form.platform}`,
    `Game             : ${form.gameName || "-"}`,
    `In-Game ID/Nick  : ${form.inGameId || "-"}`,
    `Mode Mabar       : ${form.mode}`,
    `Jadwal / Catatan : ${form.scheduleNote || "Fleksibel"}`,
    `Tujuan           : Open Mabar Komunitas bersama Ali Gamer`,
  ].join("\n");

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `${siteConfig.contact.mailtoSubjectPrefix} ${form.gameName || "Request Mabar"} - ${
      form.playerName || "Gamer"
    }`
  )}&body=${encodeURIComponent(formattedTicketText)}`;

  const handleGenerateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.playerName.trim() || !form.gameName.trim() || !form.inGameId.trim()) {
      setErrorMsg("Lengkapi Nama Panggilan, Nama Game, dan In-Game ID/Nickname dulu ya!");
      return;
    }
    setErrorMsg(null);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setTicketCode(`AG-${randomNum}`);
    cyberSound.playSuccess();
  };

  return (
    <section id="request-mabar" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
            <Ticket className="h-3.5 w-3.5" />
            COMMAND CENTER // KONTAK &amp; REQUEST MABAR
          </div>
          <h2 className="font-display text-3xl font-bold text-white uppercase sm:text-4xl lg:text-5xl">
            Hubungi &amp; <span className="text-cyan-300">Ajukan Jadwal Mabar</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Buat tiket mabar otomatis lalu kirim via Email atau salin untuk DM ke Instagram Ali
            Gamer. Kamu juga bisa langsung menghubungi akun resmi di bawah ini.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Prominent Official Instagram & Email Cards */}
          <div className="space-y-5 lg:col-span-5">
            {/* Instagram Highlight Card */}
            <div className="rounded-xl border border-pink-500/35 bg-gradient-to-br from-[#190A1C]/95 via-[#0B101D] to-[#0A101E] p-6 backdrop-blur-xl shadow-[0_0_30px_rgba(236,72,153,0.12)]">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-amber-500 text-white shadow-lg">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-pink-300 uppercase">
                      OFFICIAL INSTAGRAM
                    </div>
                    <div className="font-display text-xl font-bold text-white">
                      {siteConfig.contact.instagramHandle}
                    </div>
                  </div>
                </div>
                <span className="rounded border border-pink-400/30 bg-pink-500/10 px-2.5 py-0.5 font-mono text-[10px] text-pink-300">
                  DM FAST RESPONSE
                </span>
              </div>

              <p className="text-sm text-slate-300">
                Follow &amp; DM langsung buat janjian mabar cepat, cek info live lobby, atau ajak
                main game mendadak.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => cyberSound.playClick()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2.5 font-display text-xs font-bold tracking-wider text-white uppercase transition hover:brightness-110"
                >
                  Buka Instagram
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(siteConfig.contact.instagramHandle, "ig-card")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-pink-400/45 cursor-pointer"
                >
                  {copiedKey === "ig-card" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Handle
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Email Highlight Card */}
            <div className="rounded-xl border border-cyan-400/35 bg-gradient-to-br from-[#081A24]/95 via-[#0B101D] to-[#0A101E] p-6 backdrop-blur-xl shadow-[0_0_30px_rgba(0,240,255,0.1)]">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#3B82F6] text-[#05050A] shadow-lg">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                      OFFICIAL EMAIL
                    </div>
                    <div className="truncate font-display text-lg font-bold text-white sm:text-xl">
                      {siteConfig.contact.email}
                    </div>
                  </div>
                </div>
                <span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                  MABAR &amp; COLLAB
                </span>
              </div>

              <p className="text-sm text-slate-300">
                Kirim jadwal mabar terencana, ajakan custom tournament komunitas, atau kolaborasi
                konten gaming lewat Email.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  onClick={() => cyberSound.playClick()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#05050A] uppercase transition hover:brightness-110"
                >
                  Kirim Email
                  <Send className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(siteConfig.contact.email, "email-card")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-cyan-400/45 cursor-pointer"
                >
                  {copiedKey === "email-card" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Active Schedule Box */}
            <div className="rounded-xl border border-white/10 bg-[#0A101E]/80 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-300 uppercase">
                <Clock className="h-4 w-4" />
                Jadwal Mabar Utama
              </div>
              <p className="mt-2 text-sm text-slate-200">{siteConfig.status.activeHours}</p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">
                {siteConfig.status.serverRegion}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Open Mabar Ticket Builder */}
          <div className="lg:col-span-7">
            <div className="border border-cyan-400/30 bg-[#0A101F]/95 p-6 clip-chamfer backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                    TACTICAL TICKET BUILDER
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Form Request Open Mabar
                  </h3>
                </div>
                <span className="rounded border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
                  100% GRATIS
                </span>
              </div>

              <form onSubmit={handleGenerateTicket} className="space-y-5">
                {/* Quick Highlight Game Chips */}
                <div>
                  <label className="mb-2 block font-mono text-[11px] text-slate-300 uppercase">
                    Pilih Cepat Game Highlight (atau ketik game lain di bawah)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_GAMES.map((item) => {
                      const active = form.gameName === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => {
                            cyberSound.playClick();
                            setForm((prev) => ({
                              ...prev,
                              gameName: item.name,
                              platform: item.platform,
                            }));
                          }}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                            active
                              ? "border-cyan-400 bg-cyan-400/15 text-cyan-200"
                              : "border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40"
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="playerName"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      Nama / Panggilan Kamu *
                    </label>
                    <input
                      id="playerName"
                      type="text"
                      value={form.playerName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, playerName: e.target.value }))
                      }
                      placeholder="Contoh: Reza / Raka"
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="platform"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      Platform
                    </label>
                    <select
                      id="platform"
                      value={form.platform}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          platform: e.target.value as MabarRequestFormState["platform"],
                        }))
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="PC">PC</option>
                      <option value="Mobile">Mobile</option>
                      <option value="Crossplay">Crossplay (PC + Mobile/Console)</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gameName"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      Judul Game (Bebas PC/Mobile) *
                    </label>
                    <input
                      id="gameName"
                      type="text"
                      value={form.gameName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, gameName: e.target.value }))
                      }
                      placeholder="MLBB, Valorant, DbD, atau game lain"
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inGameId"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      In-Game Nickname / ID *
                    </label>
                    <input
                      id="inGameId"
                      type="text"
                      value={form.inGameId}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, inGameId: e.target.value }))
                      }
                      placeholder="Contoh: Nick#TAG atau ID Server"
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="mode"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      Mode Mabar
                    </label>
                    <select
                      id="mode"
                      value={form.mode}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          mode: e.target.value as MabarRequestFormState["mode"],
                        }))
                      }
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    >
                      <option value="Fun / Santai">Fun / Santai</option>
                      <option value="Push Rank">Push Rank</option>
                      <option value="Custom Room">Custom Room / Lobby</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="scheduleNote"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300 uppercase"
                    >
                      Jam Main / Catatan Tambahan
                    </label>
                    <input
                      id="scheduleNote"
                      type="text"
                      value={form.scheduleNote}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, scheduleNote: e.target.value }))
                      }
                      placeholder="Contoh: Malam ini jam 20:00 WIB, siap voice"
                      className="w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 font-mono text-xs text-rose-300">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-gradient-to-r from-[#00F0FF] via-[#3B82F6] to-[#FF4655] px-6 py-3.5 font-display text-sm font-bold tracking-wider text-white uppercase clip-chamfer-sm shadow-[0_0_25px_rgba(0,240,255,0.28)] transition hover:brightness-110 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Buat Tiket Mabar Sekarang
                </button>
              </form>

              {/* Generated Ticket Output */}
              <AnimatePresence>
                {ticketCode && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="mt-6 rounded-xl border border-emerald-400/40 bg-[#06121A] p-5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-emerald-300">
                        TIKET SIAP DIKIRIM // {ticketCode}
                      </span>
                      <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                        READY
                      </span>
                    </div>

                    <pre className="overflow-x-auto rounded-lg border border-white/10 bg-[#04070E] p-3 font-mono text-xs leading-relaxed text-slate-200">
                      {formattedTicketText}
                    </pre>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <a
                        href={mailtoHref}
                        onClick={() => cyberSound.playClick()}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 font-display text-xs font-bold tracking-wider text-[#05050A] uppercase transition hover:brightness-110"
                      >
                        <Mail className="h-4 w-4" />
                        Kirim via Aplikasi Email
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          onCopy(formattedTicketText, "ticket");
                          window.open(
                            siteConfig.contact.instagramUrl,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-pink-400/50 bg-pink-500/15 px-4 py-2.5 font-display text-xs font-bold tracking-wider text-pink-200 uppercase transition hover:bg-pink-500/25 cursor-pointer"
                      >
                        <InstagramIcon className="h-4 w-4" />
                        {copiedKey === "ticket"
                          ? "Tersalin! Buka IG DM"
                          : "Salin Tiket & Buka IG DM"}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
