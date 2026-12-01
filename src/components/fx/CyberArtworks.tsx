"use client";

import React, { useId } from "react";
import { HighlightGameId } from "@/data/games";

/**
 * Multi-layered vector Cyber Command Arena artwork for the Hero Section.
 */
export function HeroArenaArt() {
  const uid = useId().replace(/:/g, "");

  return (
    <div className="relative w-full aspect-[16/11] select-none overflow-hidden rounded-xl border border-cyan-400/25 bg-[#070B14] shadow-[0_0_50px_rgba(0,240,255,0.12)]">
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0, 240, 255, 0.16), transparent 62%), radial-gradient(circle at 82% 20%, rgba(255, 70, 85, 0.16), transparent 45%), radial-gradient(circle at 18% 82%, rgba(255, 184, 0, 0.14), transparent 45%)",
        }}
      />

      <svg
        viewBox="0 0 640 440"
        className="relative z-10 h-full w-full"
        aria-label="Ali Gamer Futuristic Dual PC and Mobile Gaming Command Arena"
      >
        <defs>
          <linearGradient id={`cyanBeam-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF4655" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id={`goldBeam-${uid}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFB800" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id={`coreGlow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#00F0FF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Perspective floor grid */}
        <g opacity="0.32" stroke="#00F0FF" strokeWidth="0.8">
          <line x1="40" y1="360" x2="600" y2="360" />
          <line x1="90" y1="330" x2="550" y2="330" />
          <line x1="140" y1="305" x2="500" y2="305" />
          <line x1="180" y1="285" x2="460" y2="285" />
          <line x1="320" y1="285" x2="320" y2="415" />
          <line x1="250" y1="285" x2="140" y2="415" />
          <line x1="390" y1="285" x2="500" y2="415" />
          <line x1="190" y1="285" x2="20" y2="390" />
          <line x1="450" y1="285" x2="620" y2="390" />
        </g>

        {/* Core energy glow */}
        <circle cx="320" cy="200" r="165" fill={`url(#coreGlow-${uid})`} />

        {/* Outer rotating cyber HUD ring */}
        <g style={{ transformOrigin: "320px 200px" }} className="animate-spin-slow">
          <circle
            cx="320"
            cy="200"
            r="142"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="1.2"
            strokeDasharray="18 10 4 10"
            opacity="0.55"
          />
          <circle
            cx="320"
            cy="200"
            r="158"
            fill="none"
            stroke="#FF4655"
            strokeWidth="1"
            strokeDasharray="42 28"
            opacity="0.4"
          />
        </g>

        {/* Counter-rotating inner tactical ring */}
        <g style={{ transformOrigin: "320px 200px" }} className="animate-spin-slow-reverse">
          <circle
            cx="320"
            cy="200"
            r="106"
            fill="none"
            stroke="#FFB800"
            strokeWidth="1.3"
            strokeDasharray="6 14 26 14"
            opacity="0.55"
          />
        </g>

        {/* PC Ultrawide Tactical Frame (center-left) */}
        <g className="animate-float-slow">
          <polygon
            points="170,115 445,115 462,132 462,258 188,258 170,240"
            fill="#0B1324"
            fillOpacity="0.92"
            stroke={`url(#cyanBeam-${uid})`}
            strokeWidth="2"
          />
          {/* Inner HUD screen */}
          <polygon
            points="184,129 440,129 448,137 448,244 192,244 184,236"
            fill="#060B16"
            stroke="#00F0FF"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Screen waveform & tactical bars */}
          <path
            d="M204 205 L245 182 L276 196 L318 156 L360 185 L395 162 L430 175"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.2"
          />
          <path
            d="M204 222 L255 212 L292 224 L340 198 L385 216 L430 195"
            fill="none"
            stroke="#FF4655"
            strokeWidth="1.6"
            opacity="0.8"
          />
          {/* Monitor stand */}
          <polygon points="295,258 345,258 360,295 280,295" fill="#101B33" stroke="#00F0FF" strokeOpacity="0.4" />
          <line x1="255" y1="295" x2="385" y2="295" stroke="#00F0FF" strokeWidth="2.5" />
        </g>

        {/* Mobile Gaming Unit (foreground right) */}
        <g transform="translate(405, 195)">
          <rect
            x="0"
            y="0"
            width="136"
            height="76"
            rx="12"
            fill="#0D1628"
            stroke={`url(#goldBeam-${uid})`}
            strokeWidth="2"
          />
          <rect x="14" y="8" width="108" height="60" rx="6" fill="#050811" stroke="#FFB800" strokeOpacity="0.4" />
          <circle cx="38" cy="38" r="14" fill="none" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="38" cy="38" r="5" fill="#00F0FF" />
          <polygon points="88,24 108,38 88,52" fill="#FFB800" fillOpacity="0.85" />
          <circle cx="102" cy="22" r="4" fill="#FF4655" />
        </g>

        {/* Floating HUD Status Badges */}
        <g>
          <rect x="52" y="72" width="142" height="36" rx="4" fill="#091120" fillOpacity="0.92" stroke="#00F0FF" strokeOpacity="0.55" />
          <circle cx="68" cy="90" r="4.5" fill="#22C55E" />
          <text x="82" y="94" fill="#E2E8F0" fontSize="11" fontFamily="monospace" fontWeight="700">
            LOBBY: ACTIVE
          </text>

          <rect x="448" y="64" width="148" height="36" rx="4" fill="#091120" fillOpacity="0.92" stroke="#FF4655" strokeOpacity="0.55" />
          <text x="462" y="86" fill="#FF4655" fontSize="11" fontFamily="monospace" fontWeight="700">
            PC + MOBILE SYNC
          </text>

          <rect x="58" y="308" width="166" height="40" rx="4" fill="#091120" fillOpacity="0.92" stroke="#FFB800" strokeOpacity="0.55" />
          <text x="72" y="326" fill="#FFB800" fontSize="10" fontFamily="monospace" fontWeight="700">
            HIGHLIGHT QUEUE
          </text>
          <text x="72" y="340" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
            MLBB • VALO • DBD
          </text>
        </g>

        {/* Corner targeting brackets */}
        <g stroke="#00F0FF" strokeWidth="2" opacity="0.65" fill="none">
          <path d="M18 36 L18 18 L36 18" />
          <path d="M604 18 L622 18 L622 36" />
          <path d="M18 404 L18 422 L36 422" />
          <path d="M604 422 L622 422 L622 404" />
        </g>
      </svg>

      {/* Subtle scanline texture */}
      <div className="pointer-events-none absolute inset-0 bg-scanlines opacity-35" />
    </div>
  );
}

/**
 * Tailored animated promotional SVG key-art for each of the 3 highlight games.
 */
export function HighlightGameArt({ gameId }: { gameId: HighlightGameId }) {
  const uid = useId().replace(/:/g, "");

  if (gameId === "mlbb") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-amber-400/25 bg-[#080C17]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255, 184, 0, 0.24), transparent 65%), radial-gradient(circle at 80% 20%, rgba(0, 240, 255, 0.2), transparent 50%)",
          }}
        />
        <svg viewBox="0 0 400 180" className="relative z-10 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id={`mlbbSword-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF3B0" />
              <stop offset="45%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#00F0FF" />
            </linearGradient>
          </defs>
          {/* Arcane hexagonal magic rings */}
          <g style={{ transformOrigin: "200px 90px" }} className="animate-spin-slow">
            <polygon
              points="200,22 258,56 258,124 200,158 142,124 142,56"
              fill="none"
              stroke="#FFB800"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
            <circle cx="200" cy="90" r="56" fill="none" stroke="#00F0FF" strokeDasharray="10 8" strokeOpacity="0.6" />
          </g>
          {/* Radiant energy blade & crystal crest */}
          <polygon points="200,16 214,88 200,148 186,88" fill={`url(#mlbbSword-${uid})`} />
          <polygon points="154,96 200,78 246,96 200,114" fill="none" stroke="#FFB800" strokeWidth="2.5" />
          <circle cx="200" cy="90" r="10" fill="#00F0FF" />
          {/* Speed lines */}
          <line x1="36" y1="44" x2="112" y2="44" stroke="#FFB800" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="288" y1="136" x2="364" y2="136" stroke="#00F0FF" strokeOpacity="0.45" strokeWidth="2" />
          <text x="20" y="164" fill="#FFB800" fontSize="10" fontFamily="monospace" fontWeight="700" opacity="0.8">
            MOBA 5V5 // LAND OF DAWN
          </text>
        </svg>
      </div>
    );
  }

  if (gameId === "valorant") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-rose-500/30 bg-[#0A080F]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 60% 45%, rgba(255, 70, 85, 0.28), transparent 62%), radial-gradient(circle at 18% 85%, rgba(0, 240, 255, 0.16), transparent 45%)",
          }}
        />
        <svg viewBox="0 0 400 180" className="relative z-10 h-full w-full" aria-hidden="true">
          {/* Brutalist diagonal slash geometry */}
          <polygon points="45,180 120,0 165,0 90,180" fill="#FF4655" fillOpacity="0.16" />
          <polygon points="255,180 330,0 352,0 277,180" fill="#00F0FF" fillOpacity="0.1" />
          {/* Tactical reticle */}
          <g style={{ transformOrigin: "200px 90px" }} className="animate-spin-slow-reverse">
            <circle cx="200" cy="90" r="52" fill="none" stroke="#FF4655" strokeWidth="1.8" strokeDasharray="24 12" />
            <circle cx="200" cy="90" r="34" fill="none" stroke="#F8FAFC" strokeWidth="1" strokeOpacity="0.55" />
          </g>
          {/* Crosshair ticks */}
          <line x1="200" y1="22" x2="200" y2="52" stroke="#FF4655" strokeWidth="2.5" />
          <line x1="200" y1="128" x2="200" y2="158" stroke="#FF4655" strokeWidth="2.5" />
          <line x1="132" y1="90" x2="162" y2="90" stroke="#FF4655" strokeWidth="2.5" />
          <line x1="238" y1="90" x2="268" y2="90" stroke="#FF4655" strokeWidth="2.5" />
          {/* Angular V-spike emblem */}
          <polygon points="175,66 200,114 225,66 212,66 200,90 188,66" fill="#FF4655" />
          <circle cx="200" cy="90" r="4" fill="#00F0FF" />
          <text x="20" y="28" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="700" opacity="0.75">
            TACTICAL HUD // PRECISION
          </text>
          <text x="268" y="164" fill="#FF4655" fontSize="10" fontFamily="monospace" fontWeight="700" opacity="0.85">
            5V5 COMPETITIVE
          </text>
        </svg>
      </div>
    );
  }

  // Dead by Daylight atmospheric horror scene
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-lg border border-red-600/35 bg-[#090608]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(220, 38, 38, 0.30), transparent 64%), radial-gradient(circle at 20% 25%, rgba(245, 158, 11, 0.12), transparent 45%)",
        }}
      />
      <svg viewBox="0 0 400 180" className="relative z-10 h-full w-full" aria-hidden="true">
        {/* Fog mist silhouettes */}
        <ellipse cx="130" cy="145" rx="140" ry="38" fill="#7F1D1D" fillOpacity="0.24" />
        <ellipse cx="290" cy="150" rx="130" ry="34" fill="#991B1B" fillOpacity="0.2" />

        {/* Stylized claw slash marks */}
        <path d="M126 32 L162 142" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M158 26 L194 146" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" opacity="0.95" />
        <path d="M192 28 L224 144" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M224 38 L254 140" stroke="#B91C1C" strokeWidth="4" strokeLinecap="round" opacity="0.7" />

        {/* Animated Terror Radius ECG Heartbeat Wave */}
        <path
          d="M15 96 L88 96 L102 72 L116 122 L130 58 L146 116 L160 96 L245 96 L260 66 L274 128 L288 50 L304 114 L318 96 L385 96"
          fill="none"
          stroke="#FCA5A5"
          strokeWidth="2"
          className="animate-ecg"
          opacity="0.85"
        />

        <text x="20" y="26" fill="#FCA5A5" fontSize="10" fontFamily="monospace" fontWeight="700" opacity="0.8">
          TERROR RADIUS // DETECTED
        </text>
        <text x="242" y="164" fill="#EF4444" fontSize="10" fontFamily="monospace" fontWeight="700" opacity="0.85">
          4V1 SURVIVAL HORROR
        </text>
      </svg>
    </div>
  );
}
