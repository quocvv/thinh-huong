"use client";

import { useEffect } from "react";

/**
 * CSS-only ring box for low-end phones and reduced-motion users:
 * the lid flips open and the ring rises out of the cushion.
 */
export default function RingBoxFallback({ opening, onOpened, reducedMotion }: { opening: boolean; onOpened: () => void; reducedMotion: boolean }) {
  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(onOpened, reducedMotion ? 50 : 1800);
    return () => clearTimeout(t);
  }, [opening, onOpened, reducedMotion]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pb-32 [perspective:900px]">
      <div className="relative h-40 w-48">
        {/* glow */}
        <div className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,240,210,0.55),transparent_60%)] transition-opacity duration-700" style={{ opacity: opening ? 1 : 0.25 }} />
        {/* ring */}
        <div
          className="absolute left-1/2 top-6 h-16 w-16 -translate-x-1/2 rounded-full border-[6px] border-gold-400 transition-transform duration-1000 ease-out"
          style={{ transform: `translateX(-50%) translateY(${opening ? -70 : 0}px) scale(${opening ? 1.3 : 1})` }}
        >
          <span className="absolute -top-4 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 bg-white shadow-[0_0_18px_6px_rgba(255,255,255,0.7)]" />
        </div>
        {/* box base */}
        <div className="absolute bottom-0 h-20 w-full rounded-2xl bg-gradient-to-b from-midnight-600 to-midnight-800 shadow-lift">
          <div className="absolute inset-x-3 top-2 h-6 rounded-xl bg-ivory-200" />
        </div>
        {/* lid */}
        <div
          className="absolute bottom-16 h-14 w-full origin-bottom rounded-2xl bg-gradient-to-b from-midnight-500 to-midnight-700 transition-transform duration-700 ease-[cubic-bezier(.34,1.56,.64,1)]"
          style={{ transform: opening ? "rotateX(-120deg)" : "none" }}
        >
          <div className="absolute inset-x-0 bottom-0 h-px bg-gold-400" />
        </div>
      </div>
    </div>
  );
}
