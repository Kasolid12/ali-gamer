"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Volume2, VolumeX, X, Zap } from "lucide-react";
import { InstagramIcon } from "@/components/fx/BrandIcons";
import { siteConfig } from "@/config/site";
import { cyberSound } from "@/lib/sound";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    cyberSound.setEnabled(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-400/15 bg-[#05050A]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          onMouseEnter={() => cyberSound.playHover()}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center border border-cyan-400/50 bg-[#0A1324] clip-chamfer-sm shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-transform duration-200 group-hover:scale-105">
            <span className="font-display text-sm font-bold tracking-wider text-cyan-300">
              AG
            </span>
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-wider text-white">
                {siteConfig.brandName}
              </span>
              <span className="hidden rounded border border-emerald-400/35 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 sm:inline-block">
                OPEN LOBBY
              </span>
            </div>
            <p className="font-mono text-[10px] tracking-widest text-slate-400">
              PC &amp; MOBILE MABAR HUB
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi Utama">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onMouseEnter={() => cyberSound.playHover()}
              onClick={() => cyberSound.playClick()}
              className="relative font-mono text-xs font-medium tracking-wider text-slate-300 uppercase transition-colors hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${siteConfig.contact.instagramHandle}`}
            title={`Instagram ${siteConfig.contact.instagramHandle}`}
            onMouseEnter={() => cyberSound.playHover()}
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-pink-500/50 hover:bg-pink-500/10 hover:text-pink-300 sm:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${siteConfig.contact.email}`}
            aria-label={`Email ${siteConfig.contact.email}`}
            title={`Email ${siteConfig.contact.email}`}
            onMouseEnter={() => cyberSound.playHover()}
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 sm:inline-flex"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Matikan efek suara UI" : "Aktifkan efek suara UI"}
            title={soundOn ? "Sound FX: ON" : "Sound FX: OFF"}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] transition cursor-pointer ${
              soundOn
                ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-300"
                : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-slate-200"
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{soundOn ? "SFX ON" : "SFX"}</span>
          </button>

          <a
            href="#request-mabar"
            onMouseEnter={() => cyberSound.playHover()}
            onClick={() => cyberSound.playClick()}
            className="hidden items-center gap-1.5 bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] px-4 py-2 font-display text-xs font-bold tracking-wider text-[#05050A] uppercase clip-chamfer-sm transition hover:brightness-110 sm:inline-flex"
          >
            <Zap className="h-3.5 w-3.5" />
            Gas Mabar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu Navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-cyan-400/15 bg-[#070B16]/95 lg:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    cyberSound.playClick();
                    setMobileOpen(false);
                  }}
                  className="block rounded-lg border border-transparent px-3 py-2.5 font-mono text-xs tracking-wider text-slate-200 uppercase hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-pink-500/30 bg-pink-500/10 px-3 py-2 font-mono text-xs text-pink-300"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {siteConfig.contact.instagramHandle}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center justify-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 font-mono text-xs text-cyan-300"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Ali
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
