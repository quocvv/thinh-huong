"use client";

import { useState } from "react";
import { wedding } from "@/config/wedding";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/cn";

/** Nơ ruy-băng vàng cổ điển trên nắp hộp quà */
function GiftBow() {
  return (
    <svg viewBox="0 0 140 58" className="h-12 w-28 drop-shadow-sm" aria-hidden fill="none">
      {/* Đuôi ruy-băng */}
      <path d="M58 34 L34 55 L46 53 L64 38 Z" fill="#C6A15B" />
      <path d="M82 34 L106 55 L94 53 L76 38 Z" fill="#B58E47" />
      {/* Cánh nơ trái & phải */}
      <path
        d="M70 30 C52 8, 16 10, 22 28 C26 40, 52 38, 70 30 Z"
        fill="#E5C88B"
        stroke="#B58E47"
        strokeWidth="1.4"
      />
      <path
        d="M70 30 C88 8, 124 10, 118 28 C114 40, 88 38, 70 30 Z"
        fill="#D9B772"
        stroke="#B58E47"
        strokeWidth="1.4"
      />
      {/* Nút thắt giữa */}
      <rect x="61" y="22" width="18" height="16" rx="6" fill="#C6A15B" stroke="#9B7736" strokeWidth="1.3" />
    </svg>
  );
}

/** Họa tiết góc hộp quà sang trọng */
function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-8 w-8 text-gold-500/75", className)} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M2 24 V6 Q2 2 6 2 H24" />
      <path d="M7 18 V9 Q7 7 9 7 H18" strokeOpacity="0.6" />
      <circle cx="11" cy="11" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Hộp mừng cưới VietQR thiết kế như hộp quà có nơ vàng, ruy-băng & viền trang trí. */
export default function Extras() {
  const [side, setSide] = useState<"groom" | "bride">("groom");
  const [copied, setCopied] = useState(false);
  const acc = wedding.bankAccounts[side];

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(acc.accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <section id="extras" className="section !pt-0">
      <SectionTitle
        eyebrow="Mừng cưới"
        title="Hộp mừng cưới"
        subtitle={wedding.registry.message}
      />

      <div className="mx-auto max-w-xl" data-reveal>
        <div
          className="mx-auto mb-10 flex w-fit rounded-full border border-midnight-800/15 bg-white p-1 shadow-soft"
          role="tablist"
          aria-label="Chọn nhà trai hoặc nhà gái"
        >
          {(
            [
              ["groom", "Nhà trai"],
              ["bride", "Nhà gái"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={side === key}
              onClick={() => (setSide(key), setCopied(false))}
              className={cn(
                "rounded-full px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                side === key ? "bg-midnight-900 text-ivory" : "text-midnight-700/70 hover:text-midnight-900"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Hộp quà cưới có nắp nơ vàng, dải ruy-băng & khung viền đôi cổ điển */}
        <div className="relative pt-6">
          {/* Nơ ruy-băng đỉnh hộp */}
          <div className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2">
            <GiftBow />
          </div>

          <article className="relative overflow-hidden rounded-[2rem] border-2 border-gold-400/70 bg-white p-3 shadow-lift">
            {/* Dải ruy-băng dọc & ngang mảnh trang trí như hộp quà */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-gold-400/10 via-gold-400/20 to-gold-400/10" aria-hidden />
            <div className="pointer-events-none absolute inset-x-0 top-12 h-px bg-gold-400/40" aria-hidden />

            {/* Khung viền trong + 4 góc hoa văn */}
            <div className="relative flex flex-col items-center rounded-[1.5rem] border border-dashed border-gold-500/55 bg-ivory-50/90 px-6 pb-9 pt-11 text-center sm:px-10">
              <CornerFlourish className="absolute left-3 top-3" />
              <CornerFlourish className="absolute right-3 top-3 scale-x-[-1]" />
              <CornerFlourish className="absolute bottom-3 left-3 scale-y-[-1]" />
              <CornerFlourish className="absolute bottom-3 right-3 scale-[-1]" />

              <div className="relative z-10 overflow-hidden rounded-2xl border-2 border-gold-400/60 bg-white p-3 shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={acc.accountNumber}
                  src={acc.qrUrl}
                  alt={`Mã VietQR ${acc.bankName} - ${acc.accountName}`}
                  className="h-56 w-56 animate-fade-up object-contain"
                  loading="lazy"
                />
              </div>

              <p className="eyebrow relative z-10 mt-6">{acc.bankName} · {acc.sideLabel}</p>
              <h3 className="relative z-10 mt-1 font-serif text-3xl font-semibold text-midnight-900">{acc.accountName}</h3>

              <div className="relative z-10 mt-5 flex items-center gap-3 rounded-full border border-gold-400/55 bg-white px-5 py-2.5 shadow-sm">
                <code className="font-mono text-base font-semibold tracking-wider text-midnight-900">
                  {acc.accountNumber}
                </code>
                <button type="button" onClick={copyAccount} className="btn-primary !px-4 !py-1.5 !text-[10px]">
                  {copied ? "Đã sao chép!" : "Sao chép"}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
