'use client';
import React, { useEffect } from "react";

export const CursorTracker: React.FC = () => {
  useEffect(() => {
    const spotlight = document.getElementById("cursor-spotlight");
    const ring = document.getElementById("cursor-ring");

    const moveCursor = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (spotlight) {
        spotlight.style.transform = `translate3d(${x - 80}px, ${y - 80}px, 0)`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0)`;
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div
        id="cursor-spotlight"
        aria-hidden="true"
        className="fixed top-0 left-0 z-[60] pointer-events-none w-40 h-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.16),rgba(14,165,233,0.06),transparent_70%)] blur-2xl opacity-90 mix-blend-screen transition-opacity duration-300 hidden lg:block"
        style={{ transform: "translate3d(-200px, -200px, 0)" }}
      ></div>
      <div
        id="cursor-ring"
        aria-hidden="true"
        className="fixed top-0 left-0 z-[61] pointer-events-none w-10 h-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-transform duration-150 hidden lg:block"
        style={{ transform: "translate3d(-200px, -200px, 0)" }}
      ></div>
    </>
  );
};
