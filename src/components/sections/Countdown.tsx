"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { formatLongDate, formatTime } from "@/lib/date";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}

/** Half of a flap card — luxury Midnight Navy split-flap clock with crisp Ivory numerals. */
function Half({ text, bottom, className = "" }: { text: string; bottom?: boolean; className?: string }) {
  return (
    <div
      className={`absolute inset-x-0 h-1/2 overflow-hidden backface-hidden ${bottom ? "bottom-0 rounded-b-2xl border-x border-b border-[#D4AF37]/35 bg-[#1B2A4A]" : "top-0 rounded-t-2xl border-x border-t border-[#D4AF37]/35 bg-[#16213E]"} ${className}`}
    >
      <span className={`absolute inset-x-0 flex h-[200%] items-center justify-center font-serif tabular-nums text-[#FBF9F5] ${bottom ? "bottom-0" : "top-0"}`}>{text}</span>
    </div>
  );
}

/**
 * Split-flap unit: when the value changes, the old top half falls forward and
 * the new bottom half drops into place.
 */
function Flap({ value, label }: { value: string; label: string }) {
  const [shown, setShown] = useState(value);
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(0);
  const last = useRef(value);

  useEffect(() => {
    if (value === last.current) return;
    setPrev(last.current);
    setShown(value);
    setFlip((f) => f + 1);
    last.current = value;
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[4.6rem] w-full rounded-2xl text-[2.4rem] shadow-[0_12px_30px_rgba(27,42,74,0.08)] [perspective:500px] sm:h-32 sm:text-[5.2rem]">
        {/* static: new top, old bottom */}
        <Half text={shown} />
        <Half text={flip ? prev : shown} bottom />
        {/* animated flaps (re-mounted on each change) */}
        {flip > 0 && (
          <>
            <Half key={`t${flip}`} text={prev} className="flap-top-anim z-10" />
            <Half key={`b${flip}`} text={shown} bottom className="flap-bottom-anim z-10" />
          </>
        )}
        {/* delicate champagne hinge line */}
        <span className="absolute inset-x-0 top-1/2 z-20 h-px -translate-y-1/2 bg-[#0D1426]" />
        <span className="absolute -left-1 top-1/2 z-20 h-2.5 w-1.5 -translate-y-1/2 rounded-sm bg-[#D4AF37]" />
        <span className="absolute -right-1 top-1/2 z-20 h-2.5 w-1.5 -translate-y-1/2 rounded-sm bg-[#D4AF37]" />
      </div>
      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#56637A]">{label}</span>
    </div>
  );
}

/** Live split-flap countdown. Shows "--" on the server and until mounted. */
export default function Countdown() {
  const target = new Date(wedding.weddingDate).getTime();
  const [parts, setParts] = useState<Parts | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setParts(diff(target));
    const id = setInterval(() => setParts(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const married = mounted && parts == null;
  const f = (n: number | undefined, pad = 2) => (n == null ? "--" : String(n).padStart(pad, "0"));

  return (
    <section id="countdown" className="section">
      <SectionTitle
        eyebrow="Đếm ngược ngày chung đôi"
        title={married ? "Trăm năm hạnh phúc" : "Cùng đếm ngược từng ngày"}
        subtitle={`${formatLongDate(wedding.weddingDate)} · ${formatTime(wedding.weddingDate)} (${wedding.lunarDate})`}
      />
      {!married && (
        <div className="mx-auto grid max-w-4xl grid-cols-4 gap-3 sm:gap-6" data-reveal role="timer" aria-live="off">
          <Flap value={f(parts?.days, 2)} label="Ngày" />
          <Flap value={f(parts?.hours)} label="Giờ" />
          <Flap value={f(parts?.minutes)} label="Phút" />
          <Flap value={f(parts?.seconds)} label="Giây" />
        </div>
      )}
    </section>
  );
}
