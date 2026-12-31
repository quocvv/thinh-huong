"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { wedding } from "@/config/wedding";
import { formatDayMonth, formatTime } from "@/lib/date";
import { downloadIcs, googleCalendarUrl } from "@/lib/calendar";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Photo } from "@/components/ui/Photo";
import { CalendarIcon, ClockIcon, PinIcon, ShirtIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Schedule: a vertical timeline. The centre line draws as you scroll, each
 * event's photo wipes open, and the dot lights up when the event is reached.
 */
export default function Schedule() {
  const { stage, reducedMotion } = useExperience();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (stage !== "open" || reducedMotion) return;
      gsap.fromTo(".sched-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".sched-list", start: "top 65%", end: "bottom 65%", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".sched-item").forEach((el, i) => {
        const st = { trigger: el, start: "top 75%", once: true } as const;
        gsap.fromTo(el.querySelector(".sched-photo"), { clipPath: i % 2 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0%)", duration: 1.2, ease: "expo.out", scrollTrigger: st });
        gsap.from(el.querySelector(".sched-body"), { y: 40, opacity: 0, duration: 1, delay: 0.15, ease: "power3.out", scrollTrigger: st });
        gsap.fromTo(el.querySelector(".sched-dot"), { scale: 0.3, backgroundColor: "#D5DAE1" }, { scale: 1, backgroundColor: "#C6A15B", duration: 0.5, scrollTrigger: { trigger: el, start: "top 65%", once: true } });
      });
    },
    { scope: root, dependencies: [stage, reducedMotion] }
  );

  return (
    <section ref={root} id="schedule" className="section">
      <SectionTitle eyebrow="Lịch trình ngày cưới" title="Diễn biến buổi lễ" subtitle="Chạm vào từng mốc để lưu sự kiện vào lịch của bạn." />

      <div className="sched-list relative">
        <span className="absolute bottom-0 left-4 top-0 w-px bg-midnight-800/10 md:left-1/2" aria-hidden>
          <span className="sched-line block h-full origin-top bg-gradient-to-b from-gold-400 to-midnight-500" />
        </span>
        <ol className="relative space-y-16 md:space-y-24">

        {wedding.events.map((e, i) => {
          const { day, month, weekday } = formatDayMonth(e.start);
          return (
            <li key={e.id} className="sched-item relative grid gap-6 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="sched-dot absolute left-4 top-3 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-ivory bg-gold-500 shadow md:left-1/2" aria-hidden />

              <div className={cn("sched-photo relative overflow-hidden rounded-[1.5rem] shadow-soft", e.photo.width > e.photo.height ? "aspect-[3/2]" : "aspect-[3/4]", i % 2 && "md:order-2")}>
                <Photo src={e.photo.src} alt={e.photo.alt} fill sizes="(max-width: 768px) 92vw, 48vw" className="object-cover object-[50%_16%]" />
                <div className="absolute left-4 top-4 rounded-2xl bg-white/90 px-4 py-2 text-center shadow backdrop-blur">
                  <p className="font-serif text-3xl leading-none text-midnight-800">{day}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-600">{month}</p>
                </div>
              </div>

              <div className={cn("sched-body flex flex-col justify-center", i % 2 && "md:order-1 md:text-right")}>
                <p className="eyebrow">{weekday}</p>
                <h3 className="mt-2 font-serif text-3xl text-midnight-800 sm:text-4xl">{e.name}</h3>
                <p className="mt-3 leading-relaxed text-midnight-700/80">{e.description}</p>
                <dl className={cn("mt-5 space-y-2 text-sm text-midnight-800", i % 2 && "md:ml-auto")}>
                  <div className={cn("flex items-center gap-2.5", i % 2 && "md:flex-row-reverse")}>
                    <dt className="sr-only">Time</dt>
                    <ClockIcon className="h-4 w-4 shrink-0 text-gold-500" />
                    <dd>
                      {formatTime(e.start)} – {formatTime(e.end)}
                    </dd>
                  </div>
                  <div className={cn("flex items-start gap-2.5", i % 2 && "md:flex-row-reverse")}>
                    <dt className="sr-only">Venue</dt>
                    <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <dd>
                      {e.venue}
                      <span className="block text-xs text-midnight-700/60">{e.address}</span>
                    </dd>
                  </div>
                  <div className={cn("flex items-center gap-2.5", i % 2 && "md:flex-row-reverse")}>
                    <dt className="sr-only">Dress code</dt>
                    <ShirtIcon className="h-4 w-4 shrink-0 text-gold-500" />
                    <dd>{e.dressCode}</dd>
                  </div>
                </dl>
                <div className={cn("mt-6 flex flex-wrap gap-2", i % 2 && "md:justify-end")}>
                  <a href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    <CalendarIcon className="h-4 w-4" /> Lịch Google
                  </a>
                  <button type="button" onClick={() => downloadIcs(e)} className="btn-outline">
                    <CalendarIcon className="h-4 w-4" /> Apple / Outlook
                  </button>
                </div>
              </div>
            </li>
          );
        })}
        </ol>
      </div>
    </section>
  );
}
