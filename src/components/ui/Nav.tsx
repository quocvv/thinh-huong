"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { wedding } from "@/config/wedding";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { cn } from "@/lib/cn";

const LINKS = [
  ["#home", "Trang chủ"],
  ["#story", "Câu chuyện"],
  ["#aisle", "Lễ Thành Hôn"],
  ["#schedule", "Lịch trình"],
  ["#venues", "Địa điểm"],
  ["#party", "Hai gia đình"],
  ["#gallery", "Album ảnh"],
  ["#extras", "Mừng cưới"],
  ["#rsvp", "Xác nhận"],
] as const;

/**
 * Floating pill nav (appears after the ring box opens): a small music
 * equaliser, a section progress bar and a menu that slides in from the right.
 */
export default function Nav() {
  const { stage, scrollTo, lockScroll, unlockScroll, music, reducedMotion } = useExperience();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    if (!reducedMotion && panel.current) {
      gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: "expo.out" });
      gsap.from(panel.current.querySelectorAll("li"), { x: 40, opacity: 0, stagger: 0.04, duration: 0.5, delay: 0.15, ease: "power3.out" });
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lockScroll, unlockScroll, reducedMotion]);

  if (stage !== "open") return null;

  const go = (href: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollTo(href));
  };

  return (
    <>
      <div className="fixed left-1/2 top-[max(0.9rem,env(safe-area-inset-top))] z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#16213E]/90 p-1.5 pl-4 text-[#FBF9F5] shadow-lift backdrop-blur-md">
        <button type="button" onClick={() => go("#home")} className="font-script text-xl leading-none" aria-label="Về đầu trang">
          {wedding.initials.groom}&amp;{wedding.initials.bride}
        </button>
        {/* reading progress */}
        <span className="mx-3 hidden h-px w-24 bg-white/20 sm:block" aria-hidden>
          <span className="block h-full origin-left bg-[#E9D19E]" style={{ transform: `scaleX(${progress})` }} />
        </span>
        {music.available && (
          <button type="button" onClick={music.toggle} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10" aria-label={music.playing ? "Mute music" : "Play music"} aria-pressed={music.playing}>
            <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
              {[0, 0.25, 0.1].map((d, i) => (
                <span key={i} className={cn("w-[2px] origin-bottom rounded-full bg-[#E9D19E]", music.playing ? "h-full animate-eq" : "h-1")} style={{ animationDelay: `${d}s` }} />
              ))}
            </span>
          </button>
        )}
        <button type="button" onClick={() => setOpen(true)} className="rounded-full bg-[#FBF9F5] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#16213E]" aria-expanded={open} aria-controls="site-menu">
          Menu
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[45] bg-midnight-950/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div
            ref={panel}
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-ivory px-8 pb-10 pt-[max(2rem,env(safe-area-inset-top))] text-midnight-800 shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(false)} className="self-end text-[10px] font-semibold uppercase tracking-[0.12em] text-midnight-600" autoFocus>
              Đóng ✕
            </button>
            <ul className="mt-10 space-y-1">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <button type="button" onClick={() => go(href)} className="group flex w-full items-center justify-between border-b border-midnight-800/10 py-3 text-left font-serif text-2xl transition-colors hover:text-midnight-500">
                    {label}
                    <span className="text-sm text-gold-500 opacity-0 transition-opacity group-hover:opacity-100">→</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-auto font-serif text-sm italic text-midnight-700/70">“{wedding.verse.footerText}”</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-gold-600">{wedding.verse.footerReference}</p>
          </div>
        </div>
      )}
    </>
  );
}
