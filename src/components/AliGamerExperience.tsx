"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { BootPreloader } from "@/components/fx/BootPreloader";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { CyberBackground } from "@/components/fx/CyberBackground";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeTicker } from "@/components/sections/MarqueeTicker";
import { HighlightGamesSection } from "@/components/sections/HighlightGamesSection";
import { AllGamesSection } from "@/components/sections/AllGamesSection";
import { HowToJoinSection } from "@/components/sections/HowToJoinSection";
import {
  ContactRequestSection,
  MabarRequestFormState,
} from "@/components/sections/ContactRequestSection";
import { FaqFooterSection } from "@/components/sections/FaqFooterSection";
import { cyberSound } from "@/lib/sound";

export function AliGamerExperience() {
  const [form, setForm] = useState<MabarRequestFormState>({
    playerName: "",
    platform: "PC",
    gameName: "Valorant",
    inGameId: "",
    mode: "Fun / Santai",
    scheduleNote: "",
  });

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCopy = (value: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    cyberSound.playSuccess();
    setCopiedKey(key);
    setToastMsg(
      key === "ticket"
        ? "Tiket mabar tersalin! Tinggal paste di DM Instagram."
        : `Tersalin ke clipboard: ${value}`
    );

    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2200);
    window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  };

  const handleSelectGameForRequest = (
    gameName: string,
    platform: "PC" | "Mobile" | "Crossplay"
  ) => {
    setForm((prev) => ({
      ...prev,
      gameName,
      platform,
    }));
    const el = document.getElementById("request-mabar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05050A] text-[#F1F5F9]">
      <BootPreloader />
      <CustomCursor />
      <CyberBackground />

      <Navbar />

      <main>
        <HeroSection onCopy={handleCopy} copiedKey={copiedKey} />
        <MarqueeTicker />
        <HighlightGamesSection onSelectGameForRequest={handleSelectGameForRequest} />
        <AllGamesSection onSelectGameForRequest={handleSelectGameForRequest} />
        <HowToJoinSection />
        <ContactRequestSection
          form={form}
          setForm={setForm}
          onCopy={handleCopy}
          copiedKey={copiedKey}
        />
      </main>

      <FaqFooterSection />

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed right-4 bottom-5 z-[95] flex items-center gap-2.5 rounded-xl border border-emerald-400/50 bg-[#08131B]/95 px-4 py-3 font-mono text-xs text-emerald-200 shadow-[0_0_25px_rgba(16,185,129,0.25)] backdrop-blur-lg"
            role="status"
            aria-live="polite"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
