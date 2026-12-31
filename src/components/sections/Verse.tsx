"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { wedding } from "@/config/wedding";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { Photo } from "@/components/ui/Photo";

/**
 * Scripture, revealed word by word: the section pins while each word brightens
 * from faint to full as you scroll. The photo behind slowly zooms.
 */
export default function Verse() {
  const { stage, reducedMotion } = useExperience();
  const root = useRef<HTMLElement>(null);
  const { verse } = wedding;
  const words = verse.text.split(" ");

  useGSAP(
    () => {
      if (stage !== "open" || reducedMotion) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", scrub: 0.6, pin: true },
      });
      tl.fromTo(".verse-word", { opacity: 0.14 }, { opacity: 1, stagger: 0.08, ease: "none" })
        .fromTo(".verse-ref", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, ">-0.2")
        .fromTo(".verse-bg", { scale: 1.15 }, { scale: 1, ease: "none", duration: tl.duration() }, 0);
    },
    { scope: root, dependencies: [stage, reducedMotion] }
  );

  return (
    <section ref={root} id="verse" className="relative z-10 flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#16213E] px-6 py-24 text-[#FBF9F5]">
      <div className="verse-bg absolute inset-0 opacity-90">
        <Photo src={verse.photo.src} alt={verse.photo.alt} fill sizes="100vw" className="object-cover" />
      </div>
      {/* Midnight Navy romantic veil for crisp Ivory quote readability */}
      <div
        className="absolute inset-0 backdrop-blur-[2px]"
        style={{ background: "linear-gradient(180deg, rgba(22,33,62,0.56), rgba(16,24,44,0.82))" }}
      />

      <figure className="relative max-w-3xl text-center">
        <span className="font-serif text-7xl leading-none text-[#E9D19E]/80" aria-hidden>
          “
        </span>
        <blockquote className="-mt-6 font-serif text-[1.55rem] leading-snug text-[#FBF9F5] drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] [text-wrap:balance] sm:text-3xl md:text-[2.65rem] md:leading-[1.28]">
          {words.map((w, i) => (
            <span key={i} className="verse-word">
              {w}{" "}
            </span>
          ))}
        </blockquote>
        <figcaption className="verse-ref mt-10 text-xs font-semibold uppercase tracking-[0.12em] text-[#E9D19E]">{verse.reference}</figcaption>
      </figure>
    </section>
  );
}
