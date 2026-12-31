"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { wedding } from "@/config/wedding";
import { formatTime } from "@/lib/date";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { Photo } from "@/components/ui/Photo";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

/** 2D fallback: the couple photo in an arched frame. */
function HeroFallback() {
  const p = wedding.gallery[0];
  return (
    <div className="absolute inset-x-0 bottom-[8%] flex justify-center md:inset-y-0 md:left-auto md:right-[8%] md:items-center">
      <div className="relative aspect-[3/4] w-[62vw] max-w-[360px] overflow-hidden rounded-t-full border border-gold-300/40 shadow-lift">
        <Photo src={p.src} alt={p.alt} fill sizes="420px" className="object-cover object-[50%_18%]" priority />
      </div>
    </div>
  );
}

/** One line of text that animates smoothly without ever clipping tall calligraphy flourishes. */
function Line({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="block overflow-visible">
      <span className={`hero-line block leading-[1.35] ${className ?? ""}`}>{children}</span>
    </span>
  );
}

export default function Hero() {
  const { stage, quality, reducedMotion, scrollTo } = useExperience();
  const root = useRef<HTMLElement>(null);
  const { bride, groom, weddingDate, city, invitation } = wedding;

  useGSAP(
    () => {
      if (stage !== "open" || reducedMotion) return;
      gsap
        .timeline({ delay: 0.6 })
        .from(".hero-line", { opacity: 0, y: 28, duration: 1.2, ease: "expo.out", stagger: 0.14 })
        .from(".hero-fade", { opacity: 0, y: 16, duration: 0.9, stagger: 0.1, ease: "power2.out" }, "-=0.8");
      gsap.to(".hero-copy", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "80% top", scrub: true } });
    },
    { scope: root, dependencies: [stage, reducedMotion] }
  );

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-[100svh] overflow-hidden text-[#FBF9F5]"
      style={{
        background:
          "radial-gradient(900px 520px at 18% 12%, rgba(76, 114, 176, 0.42), transparent 68%), radial-gradient(760px 540px at 88% 88%, rgba(212, 175, 55, 0.14), transparent 70%), linear-gradient(180deg, #10192D 0%, #192A4A 52%, #243A63 100%)",
      }}
    >
      {/* twinkling starry evening sky */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {Array.from({ length: 42 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] animate-twinkle rounded-full bg-[#FBF9F5]"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 58}%`, animationDelay: `${(i % 7) * 0.4}s` }}
          />
        ))}
      </div>

      {quality === "2d" ? <HeroFallback /> : <HeroScene start={stage === "open"} high={quality === "high"} fallback={<HeroFallback />} />}

      <div className="hero-copy pointer-events-none relative z-10 mx-auto flex w-full max-w-6xl flex-col px-5 pt-[max(4.75rem,9svh)] text-center sm:px-8 md:justify-center md:pt-0 md:text-left">
        <div className="md:max-w-[46%] lg:max-w-[48%]">
          <div className="hero-fade inline-flex items-center gap-3 md:flex">
            <span className="hidden h-px w-8 bg-[#E9D19E]/75 md:inline-block" aria-hidden />
            <p className="eyebrow !tracking-[0.12em] !text-[#E9D19E]">{invitation.preTitle}</p>
          </div>

          <h1 className="mt-3 font-script font-normal sm:mt-5">
            <Line className="whitespace-nowrap text-[11.5vw] text-[#FBF9F5] drop-shadow-[0_4px_20px_rgba(10,16,32,0.5)] sm:text-6xl md:text-[3.6rem] lg:text-[4.65rem]">
              {groom.firstName}
            </Line>
            <span className="hero-fade my-0.5 flex items-center justify-center gap-4 md:justify-start">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E9D19E]/70 md:w-12 md:from-[#E9D19E]/70 md:to-[#E9D19E]/20" aria-hidden />
              <span className="font-script px-1 text-3xl leading-[1.35] text-[#E9D19E] sm:text-4xl lg:text-5xl">&amp;</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E9D19E]/70 md:w-20 md:from-transparent md:to-[#E9D19E]/70" aria-hidden />
            </span>
            <Line className="whitespace-nowrap text-[11.5vw] text-[#FBF9F5] drop-shadow-[0_4px_20px_rgba(10,16,32,0.5)] sm:text-6xl md:text-[3.6rem] lg:text-[4.65rem]">
              {bride.firstName}
            </Line>
          </h1>

          <p className="hero-fade mx-auto mt-3.5 max-w-md text-xs leading-relaxed text-[#FBF9F5]/80 sm:mt-5 sm:text-sm md:mx-0">
            {invitation.line}
          </p>

          {/* Save-the-date editorial bar */}
          <div className="hero-fade mx-auto mt-5 max-w-md border-y border-[#E9D19E]/30 py-3.5 sm:mt-7 sm:py-4 md:mx-0">
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-6 md:justify-start">
              <div className="text-center sm:text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E9D19E]">
                  Chủ Nhật · {formatTime(weddingDate)}
                </p>
                <p className="mt-0.5 font-serif text-xl font-medium tracking-[0.08em] text-[#FBF9F5] sm:text-2xl lg:text-[1.7rem]">
                  17 . 01 . 2027
                </p>
              </div>

              <span className="hidden h-9 w-px bg-[#E9D19E]/30 sm:block" aria-hidden />

              <div className="text-center sm:text-left">
                <p className="text-[11px] font-medium text-[#E9D19E]/90 sm:text-xs">{wedding.lunarDate}</p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#C5D2E4] sm:text-[11px]">
                  {city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#verse")}
        className="hero-fade absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FBF9F5]/75"
      >
        <span className="relative h-9 w-px overflow-hidden bg-white/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-line bg-[#E9D19E]" />
        </span>
        Cuộn xuống
      </button>
    </section>
  );
}
