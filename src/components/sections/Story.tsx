"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { wedding } from "@/config/wedding";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

/**
 * Our Story: smooth 3D page-turn / book-flip reveal on scroll (no black gap,
 * no sticky overlap bugs) with gentle parallax & editorial hover depth.
 */
export default function Story() {
  const { stage, reducedMotion } = useExperience();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (stage !== "open" || reducedMotion) return;
      gsap.utils.toArray<HTMLElement>(".story-card").forEach((card, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 64,
            rotateX: 14,
            rotateY: dir * 10,
            scale: 0.94,
            transformPerspective: 1400,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".story-photo").forEach((ph) =>
        gsap.fromTo(
          ph,
          { scale: 1.14, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true },
          }
        )
      );
    },
    { scope: root, dependencies: [stage, reducedMotion] }
  );

  return (
    <section ref={root} id="story" className="section">
      <SectionTitle eyebrow="Hành trình yêu thương" title="Câu chuyện của chúng mình" />
      <div className="space-y-10 [perspective:1400px] md:space-y-14">
        {wedding.story.map((c, i) => (
          <article
            key={c.title}
            className="story-card group card grid overflow-hidden !rounded-[2rem] border-[#E6DDD0] bg-white transition-shadow duration-500 will-change-transform hover:shadow-lift md:grid-cols-2"
          >
            <div className={cn("relative aspect-[3/4] overflow-hidden ring-1 ring-inset ring-[#D4AF37]/35 md:aspect-auto md:min-h-[480px]", i % 2 && "md:order-2")}>
              <div className="story-photo absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <Photo src={c.photo.src} alt={c.photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-[50%_16%]" />
              </div>
              <span className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/50 bg-[#FBF9F5]/95 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1B2A4A] backdrop-blur">
                Chương {i + 1}
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-12">
              <p className="eyebrow">{c.date}</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight text-[#1B2A4A] sm:text-4xl">{c.title}</h3>
              <p className="mt-5 leading-relaxed text-[#56637A]">{c.text}</p>
              <span className="mt-8 font-script text-4xl text-[#C8A253]" aria-hidden>
                {wedding.initials.groom} &amp; {wedding.initials.bride}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
