"use client";

import { wedding } from "@/config/wedding";
import { formatLongDate } from "@/lib/date";
import { Ornament } from "@/components/ui/Ornament";
import { PhoneIcon } from "@/components/ui/Icons";

/** Swinging wedding bells (inline SVG) */
function Bells() {
  return (
    <div className="flex justify-center gap-1 text-gold-400" aria-hidden>
      {[0, 1].map((i) => (
        <svg key={i} viewBox="0 0 40 48" className="h-12 w-10 origin-top animate-bell-swing" style={{ animationDelay: `${i * 0.6}s`, animationDirection: i ? "reverse" : "normal" }}>
          <path d="M20 4 v4 M8 34 c2-4 2-10 2-14 a10 10 0 0 1 20 0 c0 4 0 10 2 14 z M6 34 h28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="39" r="3" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/** Footer: bells, closing verse, monogram, hashtag, contacts. */
export default function Footer() {
  const { verse, initials, hashtag, contacts, footer, bride, groom, weddingDate, city } = wedding;

  return (
    <footer className="relative z-10 overflow-hidden bg-[#16213E] text-[#FBF9F5]">
      {/* hashtag marquee */}
      <div className="overflow-hidden border-y border-[#D4AF37]/30 bg-[#1B2A4A] py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-serif text-4xl italic text-[#FBF9F5]/90 sm:text-6xl">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              {hashtag}
              <span className="text-2xl not-italic text-[#E9D19E]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-[max(3rem,env(safe-area-inset-bottom))] pt-16 text-center">
        <Bells />
        <p className="mx-auto mt-8 max-w-xl font-serif text-2xl italic leading-relaxed text-[#FBF9F5] sm:text-3xl" data-reveal>
          “{verse.footerText}”
        </p>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E9D19E]">{verse.footerReference}</p>

        <Ornament className="mx-auto my-10 w-40 text-[#D4AF37]" />

        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#E9D19E]/60 bg-white/[0.04]" data-reveal>
          <span className="font-script text-4xl text-[#E9D19E]">
            {initials.groom}&amp;{initials.bride}
          </span>
        </div>
        <p className="mx-auto mt-8 max-w-lg text-[#FBF9F5]/80">{footer.thankYou}</p>
        <p className="mt-4 font-script text-5xl text-[#E9D19E]">
          {groom.firstName} &amp; {bride.firstName}
        </p>

        <p className="mt-14 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E9D19E]">Liên hệ gia đình</p>
        <ul className="mx-auto mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
          {contacts.map((c) => {
            const digits = c.phone.replace(/\D/g, "");
            return (
              <li key={c.phone} className="rounded-[1.75rem] border border-[#E9D19E]/30 bg-white/[0.06] p-5 backdrop-blur-sm">
                <p className="font-serif text-xl text-[#FBF9F5]">{c.name}</p>
                <p className="text-[10px] uppercase tracking-[0.12em] text-[#E9D19E]/80">{c.role}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <a
                    href={`tel:${digits}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E9D19E]/50 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FBF9F5] transition-colors duration-300 hover:bg-[#E9D19E] hover:text-[#16213E]"
                  >
                    <PhoneIcon className="h-4 w-4" /> {c.phone}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-12 text-[10px] uppercase tracking-[0.12em] text-[#FBF9F5]/50">
          {formatLongDate(weddingDate)} · {city}
        </p>
      </div>
    </footer>
  );
}
