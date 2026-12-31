"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { wedding } from "@/config/wedding";
import { enableTilt } from "@/lib/tilt";
import { useExperience } from "@/components/providers/ExperienceProvider";
import RingBoxFallback from "./RingBoxFallback";

const RingBoxScene = dynamic(() => import("@/components/three/RingBoxScene"), { ssr: false });

/**
 * The ring-box gate. Tap "Open" → the lid springs back, the ring rises,
 * doves fly out and the camera dives through the ring → white flash → site.
 * The tap is also the user gesture used to start music and request tilt access.
 */
export default function RingGate() {
  const { stage, setStage, quality, reducedMotion, music } = useExperience();
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const flash = useRef<HTMLDivElement>(null);

  // Lazily preload 3D GLB models & HeroScene in the background once the opening gate is visible
  useEffect(() => {
    if (stage !== "gate" || quality === "2d") return;
    const t = window.setTimeout(() => {
      import("@/components/three/figures").then((m) => m.preloadChibiModels()).catch(() => null);
      import("@/components/three/HeroScene").catch(() => null);
    }, 700);
    return () => window.clearTimeout(t);
  }, [stage, quality]);

  const open = () => {
    if (opening) return;
    setOpening(true);
    enableTilt();
    if (quality !== "2d") {
      import("@/components/three/figures").then((m) => m.preloadChibiModels()).catch(() => null);
    }
    if (wedding.music.playOnOpen && music.available) music.play();
    window.setTimeout(() => onOpened(), 7000);
  };

  const finished = useRef(false);
  const onOpened = useCallback(() => {
    if (finished.current) return; // runs once, whether called by the scene or the safety net
    finished.current = true;
    const d = reducedMotion ? 0.01 : 1;
    gsap
      .timeline({ onComplete: () => setDone(true) })
      .to(flash.current, { opacity: 1, duration: d * 0.45, ease: "power2.inOut" })
      .add(() => setStage("open"))
      .to(root.current, { opacity: 0, duration: d * 0.95, ease: "power2.out" }, "+=0.05");
  }, [reducedMotion, setStage]);

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-50 overflow-hidden text-[#FBF9F5]"
      style={{ background: "linear-gradient(180deg, #0E172A 0%, #182848 52%, #253C66 100%)" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_46%_at_50%_45%,rgba(120,152,204,0.28),transparent)]" />
      {stage !== "loading" &&
        (quality === "2d" ? (
          <RingBoxFallback opening={opening} onOpened={onOpened} reducedMotion={reducedMotion} />
        ) : (
          <RingBoxScene
            opening={opening}
            onOpened={onOpened}
            high={quality === "high"}
            fallback={<RingBoxFallback opening={opening} onOpened={onOpened} reducedMotion={reducedMotion} />}
          />
        ))}

      <div
        className="pointer-events-none absolute inset-x-0 top-[max(2.5rem,env(safe-area-inset-top))] text-center transition-opacity duration-500"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E9D19E]">Lễ Thành Hôn</p>
        <p className="mt-2.5 font-serif text-sm italic text-[#FBF9F5]/80">{wedding.invitation.boxLine}</p>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2.5 px-6 pb-[max(2.25rem,env(safe-area-inset-bottom))] text-center transition-all duration-500"
        style={{ opacity: opening ? 0 : 1, transform: opening ? "translateY(20px)" : "none", pointerEvents: opening ? "none" : "auto" }}
      >
        <p className="font-script text-5xl leading-[1.25] text-[#FBF9F5] sm:text-6xl">
          {wedding.groom.firstName} <span className="text-[#E9D19E]">&amp;</span> {wedding.bride.firstName}
        </p>
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#C5D2E4]">Trân trọng kính mời bạn chung vui</p>
        <button type="button" onClick={open} disabled={opening || stage !== "gate"} className="btn-gold mt-2">
          Mở hộp nhẫn
        </button>
      </div>

      <div ref={flash} className="pointer-events-none absolute inset-0 bg-[#FBF9F5] opacity-0" />
    </div>
  );
}
