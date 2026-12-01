"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

const COLORS = ["#00F0FF", "#FF4655", "#FFB800", "#38BDF8"];

/**
 * Interactive particle starfield & subtle parallax cyber-grid canvas.
 */
export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(58, Math.max(24, Math.floor(width / 26)));
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      size: Math.random() * 1.8 + 0.8,
      color: COLORS[idx % COLORS.length],
      alpha: Math.random() * 0.55 + 0.2,
    }));

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Parallax is part of the motion effect, so skip it when the user
      // prefers reduced motion.
      const offsetX = prefersReduced ? 0 : mouseRef.current.x * 0.4;
      const offsetY = prefersReduced ? 0 : mouseRef.current.y * 0.4;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        const drawX = p.x + offsetX;
        const drawY = p.y + offsetY;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        // Connect close cyber particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = drawX - (p2.x + offsetX);
          const dy = drawY - (p2.y + offsetY);
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(p2.x + offsetX, p2.y + offsetY);
            ctx.strokeStyle = "#00F0FF";
            ctx.globalAlpha = (1 - dist / 125) * 0.085;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // Keep the static scene valid after a viewport change.
      for (const p of particles) {
        p.x = Math.min(p.x, width);
        p.y = Math.min(p.y, height);
      }

      if (prefersReduced) draw();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / Math.max(width, 1) - 0.5) * 26,
        y: (e.clientY / Math.max(height, 1) - 0.5) * 26,
      };
    };

    window.addEventListener("resize", handleResize);
    if (!prefersReduced) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    if (prefersReduced) {
      draw();
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-80" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* Top & bottom ambient vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(0, 240, 255, 0.11), transparent 70%), radial-gradient(ellipse 70% 40% at 50% 100%, rgba(255, 70, 85, 0.08), transparent 70%)",
        }}
      />
    </div>
  );
}
