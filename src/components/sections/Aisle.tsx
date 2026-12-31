"use client";

import dynamic from "next/dynamic";
import { memo, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { wedding } from "@/config/wedding";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

// Memoised so caption updates (React state) never re-render the 3D scene.
const AisleScene = memo(dynamic(() => import("@/components/three/AisleScene"), { ssr: false }));

const CAPTIONS = [
  { from: 0, to: 0.12, eyebrow: "Lễ Thành Hôn", text: "Cô dâu tiến vào lễ đường" },
  { from: 0.12, to: 0.68, eyebrow: "Từng bước chân", text: "Cùng nhau đi tới mãi mãi" },
  { from: 0.68, to: 0.88, eyebrow: "Trước hai bên gia đình", text: "Lời hẹn ước trăm năm…" },
  { from: 0.88, to: 1.01, eyebrow: wedding.verse.footerReference, text: "Đồng ý." },
];

/**
 * The walk down the aisle: the section pins for ~3 screens of scroll while the
 * 3D bride walks toward the groom. Captions change with each stage.
 */
export default function Aisle() {
  const { stage, quality, reducedMotion } = useExperience();
  const is2d = quality === "2d";
  const root = useRef<HTMLElement>(null);
  const progress = useRef(reducedMotion ? 1 : 0);
  const ceremonyPhoto = wedding.events.find((e) => e.id === "ceremony")!.photo;
  const [p, setP] = useState(reducedMotion ? 1 : 0);

  useGSAP(
    () => {
      if (stage !== "open" || is2d) return;
      if (reducedMotion) {
        progress.current = 1;
        setP(1);
        return;
      }
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          setP(Math.round(self.progress * 100) / 100);
        },
      });
      return () => st.kill();
    },
    // Only 2D vs 3D matters here. A runtime high→low quality drop must NOT re-create the
    // pin mid-scroll (that re-measures the start while pinned and releases the pin early).
    { dependencies: [stage, reducedMotion, is2d] }
  );

  /* 2D fallback: a ceremony photo with the order of service */
  if (quality === "2d") {
    const photo = ceremonyPhoto;
    return (
      <section id="aisle" className="band-night">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-24 md:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold-300/30">
            <Photo src={photo.src} alt={photo.alt} fill sizes="(max-width:768px) 90vw, 45vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow !text-gold-400">Lễ Thành Hôn</p>
            <h2 className="mt-3 font-serif text-5xl">Ngày chung đôi</h2>
            <p className="mt-4 text-ivory/70">Cùng chứng kiến khoảnh khắc thiêng liêng khi chúng mình chính thức về chung một nhà.</p>
          </div>
        </div>
      </section>
    );
  }

  // If WebGL fails mid-visit, the pinned section keeps working over a ceremony photo.
  const sceneFallback = (
    <div className="absolute inset-0">
      <Photo src={ceremonyPhoto.src} alt={ceremonyPhoto.alt} fill sizes="100vw" className="object-cover opacity-60" />
    </div>
  );
  const caption = CAPTIONS.find((c) => p >= c.from && p < c.to) ?? CAPTIONS[CAPTIONS.length - 1];
  const finale = p >= 0.88;

  return (
    <section
      ref={root}
      id="aisle"
      className="relative z-10 h-[100svh] overflow-hidden text-[#FBF9F5]"
      style={{ background: "linear-gradient(180deg, #101A30 0%, #1C2E52 52%, #2F4975 100%)" }}
    >
      <AisleScene progress={progress} fallback={sceneFallback} />

      <div className="pointer-events-none absolute inset-x-0 top-[max(4.75rem,10svh)] flex justify-center px-5 text-center">
        <div className="rounded-full border border-[#E9D19E]/45 bg-[#10182C]/55 px-7 py-3 backdrop-blur-md">
          <p key={caption.eyebrow} className="animate-fade-up text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E9D19E]">
            {caption.eyebrow}
          </p>
          <p key={caption.text} className={cn("mt-1 animate-fade-up text-[#FBF9F5] drop-shadow-[0_2px_12px_rgba(10,16,32,0.5)]", finale ? "font-script text-5xl sm:text-7xl" : "font-serif text-2xl italic sm:text-4xl")}>
            {caption.text}
          </p>
        </div>
      </div>

      {/* scroll progress along the aisle */}
      <div className="pointer-events-none absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 flex w-[min(74vw,380px)] -translate-x-1/2 items-center gap-3 rounded-full border border-[#E9D19E]/40 bg-[#10182C]/55 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FBF9F5] backdrop-blur-md">
        <span>Lối vào</span>
        <span className="relative h-px flex-1 bg-white/30">
          <span className="absolute inset-y-0 left-0 bg-[#E9D19E]" style={{ width: `${p * 100}%` }} />
          <span className="absolute -top-[3px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-[#FBF9F5]" style={{ left: `${p * 100}%` }} />
        </span>
        <span>Lễ đường</span>
      </div>
    </section>
  );
}
