"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cyberSound } from "@/lib/sound";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "crimson";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = "primary",
  className = "",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.16);
    y.set(offsetY * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] text-[#05050A] font-bold shadow-[0_0_26px_rgba(0,240,255,0.35)] hover:shadow-[0_0_38px_rgba(0,240,255,0.58)]"
      : variant === "crimson"
      ? "bg-gradient-to-r from-[#FF4655] to-[#DC2626] text-white font-bold shadow-[0_0_24px_rgba(255,70,85,0.35)] hover:shadow-[0_0_36px_rgba(255,70,85,0.55)]"
      : "border border-cyan-400/40 bg-[#0B1221]/85 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-400/10";

  const sharedClass = `group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm tracking-wide transition-all duration-200 clip-chamfer-sm overflow-hidden cursor-pointer ${variantClasses} ${className}`;

  const innerContent = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onMouseEnter={() => cyberSound.playHover()}
          onClick={() => {
            cyberSound.playClick();
            onClick?.();
          }}
          className={sharedClass}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          aria-label={ariaLabel}
          onMouseEnter={() => cyberSound.playHover()}
          onClick={() => {
            cyberSound.playClick();
            onClick?.();
          }}
          className={sharedClass}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
