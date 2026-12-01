"use client";

import React, { useEffect, useRef } from "react";

/**
 * Futuristic targeting reticle cursor for fine pointer desktop devices.
 * Uses direct DOM transforms to stay 60 FPS with zero React re-renders.
 */
export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const outer = outerRef.current;
    const dot = dotRef.current;
    if (!outer || !dot) return;

    // Hide the native OS cursor while the reticle is active. The CSS rule is
    // gated by the same fine-pointer / reduced-motion media conditions.
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let hoveringInteractive = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      outer.style.opacity = "1";
      dot.style.opacity = "1";
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, select, [role='button']")
      );
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        outer.dataset.active = isInteractive ? "true" : "false";
      }
    };

    const onMouseLeave = () => {
      outer.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      const scale = hoveringInteractive ? 1.45 : 1;
      outer.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${scale})`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={outerRef}
        data-active="false"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-8 w-8 rounded-full border border-cyan-400/70 opacity-0 transition-[border-color,background-color] duration-150 data-[active=true]:border-[#FF4655] data-[active=true]:bg-[#FF4655]/10"
      >
        <span className="absolute -top-1 left-1/2 h-1.5 w-[1px] -translate-x-1/2 bg-cyan-400" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-[1px] -translate-x-1/2 bg-cyan-400" />
        <span className="absolute top-1/2 -left-1 h-[1px] w-1.5 -translate-y-1/2 bg-cyan-400" />
        <span className="absolute top-1/2 -right-1 h-[1px] w-1.5 -translate-y-1/2 bg-cyan-400" />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] h-1.5 w-1.5 rounded-full bg-cyan-300 opacity-0 shadow-[0_0_10px_#00F0FF]"
      />
    </>
  );
}
