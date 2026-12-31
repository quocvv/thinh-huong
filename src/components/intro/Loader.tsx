"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { wedding } from "@/config/wedding";
import { useExperience } from "@/components/providers/ExperienceProvider";

/**
 * Loader: two interlocking rings draw themselves as assets load, with a line of
 * Scripture. On completion the screen closes in a circular wipe onto the ring box.
 */
export default function Loader() {
  const { stage, setStage } = useExperience();
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const ready = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tasks: Promise<unknown>[] = [
      document.fonts.ready,
      new Promise((r) => (document.readyState === "complete" ? r(null) : window.addEventListener("load", r, { once: true }))),
      new Promise((r) => setTimeout(r, 600)),
      import("@/components/three/RingBoxScene").catch(() => null),
    ];
    let cancelled = false;
    Promise.all(tasks).then(() => {
      if (!cancelled) ready.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let p = 0;
    const tick = () => {
      const target = ready.current ? 100 : 88;
      p += (target - p) * (ready.current ? 0.18 : 0.045);
      if (target - p < 0.5) p = target;
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (progress < 100 || stage !== "loading" || !root.current) return;
    gsap
      .timeline({ delay: 0.3, onComplete: () => setHidden(true) })
      .add(() => setStage("gate"))
      .fromTo(root.current, { clipPath: "circle(150% at 50% 50%)" }, { clipPath: "circle(0% at 50% 50%)", duration: 1.2, ease: "expo.inOut" });
  }, [progress, stage, setStage]);

  if (hidden) return null;
  const pct = Math.round(progress);
  const C = 2 * Math.PI * 34;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#16213E] px-6 text-[#FBF9F5]"
      role="progressbar"
      aria-label="Loading invitation"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <svg viewBox="0 0 160 110" className="w-48" fill="none" strokeLinecap="round" aria-hidden>
        <circle cx="58" cy="55" r="34" stroke="#E9D19E" strokeWidth="2.2" strokeDasharray={C} strokeDashoffset={C * (1 - Math.min(1, progress / 70))} transform="rotate(-90 58 55)" />
        <circle cx="102" cy="55" r="34" stroke="#C5D2E4" strokeWidth="2.2" strokeDasharray={C} strokeDashoffset={C * (1 - Math.max(0, Math.min(1, (progress - 25) / 75)))} transform="rotate(90 102 55)" />
        <path d="M58 21 l4 -8 l4 8" stroke="#E9D19E" strokeWidth="1.5" opacity={progress > 80 ? 1 : 0} style={{ transition: "opacity .6s" }} />
      </svg>
      <p className="mt-8 font-serif text-5xl tabular-nums text-[#FBF9F5]">{pct}</p>
      <p className="mt-6 max-w-xs text-center font-serif text-lg italic text-[#FBF9F5]/80 transition-opacity duration-1000" style={{ opacity: progress > 20 ? 1 : 0 }}>
        “{wedding.verse.loaderText}”
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-[#E9D19E]">{wedding.verse.loaderReference}</p>
    </div>
  );
}
