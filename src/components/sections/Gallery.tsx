"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Photo } from "@/components/ui/Photo";
import { ChevronIcon } from "@/components/ui/Icons";

const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

/**
 * Album ảnh cưới 3D Coverflow Carousel:
 * - Hiển thị ảnh trung tâm sắc nét cùng 2 bên nghiêng 3D sang trọng
 * - Hỗ trợ vuốt/kéo mượt trên điện thoại, bấm ảnh hai bên để chuyển, tự chạy êm dịu & mở Lightbox
 */
export default function Gallery() {
  const photos = wedding.gallery;
  const n = photos.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const dragStart = useRef<{ x: number; moved: boolean } | null>(null);

  const go = (idx: number) => setActive(((idx % n) + n) % n);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  // Tự động chuyển slide dịu nhẹ (dừng khi rê chuột hoặc mở Lightbox)
  useEffect(() => {
    if (paused || lightbox !== null) return;
    const id = setInterval(() => setActive((a) => (a + 1) % n), 4200);
    return () => clearInterval(id);
  }, [paused, lightbox, n]);

  // Tính khoảng cách vòng tròn ngắn nhất (-2, -1, 0, +1, +2)
  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, moved: false };
    setPaused(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    if (Math.abs(e.clientX - dragStart.current.x) > 12) {
      dragStart.current.moved = true;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const moved = dragStart.current.moved;
    dragStart.current = null;
    setPaused(false);
    if (moved) {
      if (dx < -45) next();
      else if (dx > 45) prev();
    }
  };

  return (
    <section
      id="gallery"
      className="relative z-10 overflow-hidden bg-[#FBF9F5] py-20 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="px-5">
        <SectionTitle
          eyebrow="Khoảnh khắc đáng nhớ"
          title="Album ảnh cưới"
          subtitle="Vuốt ngang hoặc bấm ảnh hai bên để chuyển slide, chạm vào ảnh giữa để xem toàn màn hình."
        />
      </div>

      {/* 3D Coverflow Stage */}
      <div
        className="relative mx-auto mt-4 h-[430px] w-full max-w-6xl touch-pan-y select-none [perspective:1400px] sm:h-[520px] md:h-[560px]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-roledescription="carousel"
        aria-label="Album ảnh cưới"
      >
        {photos.map((p, idx) => {
          const off = getOffset(idx);
          const abs = Math.abs(off);
          if (abs > 2) return null;

          const isCenter = off === 0;
          const translateX = off * 68; // % width offset
          const scale = isCenter ? 1 : abs === 1 ? 0.83 : 0.68;
          const rotateY = off * -18;
          const opacity = isCenter ? 1 : abs === 1 ? 0.78 : 0.35;
          const zIndex = 30 - abs * 10;

          return (
            <button
              key={p.src}
              type="button"
              onClick={() => (isCenter ? setLightbox(idx) : go(idx))}
              aria-label={isCenter ? `Phóng to ảnh: ${p.alt}` : `Chuyển tới ảnh: ${p.alt}`}
              className={`group absolute left-1/2 top-1/2 h-[390px] w-[268px] overflow-hidden rounded-[1.5rem] border bg-white p-2 shadow-lift transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[470px] sm:w-[325px] md:h-[510px] md:w-[350px] ${
                isCenter ? "border-[#1B2A4A] ring-1 ring-[#D4AF37]/40" : "border-[#E6DDD0]"
              }`}
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                zIndex,
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-ivory-300">
                <Photo
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 640px) 280px, 380px"
                  loading={abs <= 1 ? "eager" : "lazy"}
                  className="pointer-events-none object-cover object-[50%_16%] transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />
                {isCenter && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight-950/75 via-midnight-950/20 to-transparent px-4 pb-4 pt-12 text-center">
                    <p className="font-serif text-lg italic text-ivory">{p.alt}</p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Điều khiển & chỉ số slide */}
      <div className="mt-8 flex items-center justify-center gap-5">
        <button type="button" onClick={prev} className="btn-outline h-11 w-11 !p-0" aria-label="Ảnh trước">
          <ChevronIcon className="h-4 w-4 rotate-180" />
        </button>
        <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-midnight-800/80">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button type="button" onClick={next} className="btn-outline h-11 w-11 !p-0" aria-label="Ảnh tiếp theo">
          <ChevronIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Dải thumbnail chọn nhanh */}
      <div className="no-scrollbar mx-auto mt-10 flex max-w-5xl justify-start gap-2.5 overflow-x-auto px-5 pb-2 sm:justify-center">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => go(i)}
            className={`relative h-20 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:h-24 sm:w-16 ${
              active === i
                ? "scale-105 border-[#1B2A4A] opacity-100 shadow-md"
                : "border-transparent opacity-55 hover:opacity-95"
            }`}
            aria-label={`Xem ảnh ${i + 1}: ${p.alt}`}
            aria-current={active === i}
          >
            <Photo src={p.src} alt="" fill sizes="80px" loading="lazy" className="object-cover object-[50%_16%]" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox
          photos={photos}
          index={lightbox}
          onIndex={(i) => (setLightbox(i), setActive(i))}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
