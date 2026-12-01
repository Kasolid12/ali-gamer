"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, Mail, Terminal } from "lucide-react";
import { InstagramIcon } from "@/components/fx/BrandIcons";
import { faqItems } from "@/data/games";
import { siteConfig } from "@/config/site";
import { cyberSound } from "@/lib/sound";

export function FaqFooterSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="relative z-10 border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              <HelpCircle className="h-3.5 w-3.5" />
              INTEL &amp; FAQ
            </div>
            <h2 className="font-display text-3xl font-bold text-white uppercase sm:text-4xl">
              Pertanyaan yang Sering Ditanyakan
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#0A101E]/85 backdrop-blur-md transition hover:border-cyan-400/35"
                >
                  <button
                    type="button"
                    onClick={() => {
                      cyberSound.playClick();
                      setOpenId(isOpen ? null : item.id);
                    }}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-300 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-300">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Telemetry Footer */}
      <footer className="relative z-10 border-t border-cyan-400/20 bg-[#04060D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3 md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center border border-cyan-400/50 bg-[#0A1324] font-display text-xs font-bold text-cyan-300 clip-chamfer-sm">
                  AG
                </span>
                <span className="font-display text-xl font-bold tracking-wider text-white">
                  {siteConfig.brandName}
                </span>
              </div>
              <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-400">
                Open Mabar Komunitas untuk segala jenis game PC &amp; Mobile. Highlight aktif:
                Mobile Legends, Valorant, dan Dead by Daylight.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono text-xs text-slate-400 uppercase transition hover:text-cyan-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2 md:items-end">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-pink-300 hover:underline"
              >
                <InstagramIcon className="h-4 w-4" />
                {siteConfig.contact.instagramHandle}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 hover:underline"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.contact.email}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row">
            <span className="inline-flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              ALI GAMER COMMAND HUB // ALL PC &amp; MOBILE ARENAS
            </span>
            <span>&copy; 2026 {siteConfig.brandName}. Open Community Lobby.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
