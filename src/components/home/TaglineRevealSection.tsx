"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

const STATEMENT =
  "When one local crew engineers the distribution panel, rooftop solar array, borewell pump, and water manifold together, every circuit and brass valve holds up through Malnad monsoons.";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export default function TaglineRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = STATEMENT.split(" ");
  const [progress, setProgress] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.84;
      const end = vh * 0.28;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [reducedMotion]);

  return (
    <section className="bg-[#F6F5F0] py-24 lg:py-32">
      <div ref={containerRef} className="site-wrap">
        <div className="max-w-[780px]">
          <p className="caption-mono mb-5 text-[#5D636D]">BUILT FOR MALNAD CONDITIONS</p>
          <p className="heading-3 leading-[1.22] tracking-[-0.025em]">
            {words.map((word, idx) => {
              const threshold = idx / words.length;
              const isLit = reducedMotion || progress >= threshold;
              return (
                <span
                  key={`${word}-${idx}`}
                  className="inline-block transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    color: isLit ? "#111315" : "rgba(17, 19, 21, 0.25)",
                    marginRight: "0.28em",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
