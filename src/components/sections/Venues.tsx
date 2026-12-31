"use client";

import { useState } from "react";
import { wedding } from "@/config/wedding";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Photo } from "@/components/ui/Photo";
import { PinIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

/**
 * Venues: tabs switch between the ceremony and reception, cross-fading the
 * details and the Google Map. Below: dress code (with photos) and travel tips.
 */
export default function Venues() {
  const [tab, setTab] = useState(0);
  const v = wedding.venues[tab];
  const q = encodeURIComponent(v.mapsQuery);

  return (
    <section id="venues" className="band-night">
      <div className="section">
        <SectionTitle night eyebrow="Địa điểm tổ chức" title="Tư gia hai bên gia đình" />

        <div className="mx-auto mb-8 flex w-fit rounded-full border border-[#E6DDD0] bg-white p-1 shadow-soft" role="tablist" aria-label="Venues">
          {wedding.venues.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={cn(
                "rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors",
                tab === i ? "bg-[#1B2A4A] text-[#FBF9F5] shadow-sm" : "text-[#56637A] hover:text-[#1B2A4A]"
              )}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-5" role="tabpanel">
          <div key={v.id} className="card-night flex animate-fade-up flex-col justify-between p-7 md:col-span-2">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B2A4A] text-[#E9D19E] shadow-sm">
                <PinIcon className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-6 !text-[#A88635]">{v.label}</p>
              <h3 className="mt-2 font-serif text-3xl text-[#1B2A4A]">{v.name}</h3>
              <address className="mt-3 not-italic leading-relaxed text-[#56637A]">{v.address}</address>
              <p className="mt-4 text-sm leading-relaxed text-[#3E5A88]">{v.note}</p>
            </div>
            <a href={v.mapsUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 self-start">
              Chỉ đường Google Maps
            </a>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] border border-[#E6DDD0] bg-white shadow-soft md:col-span-3">
            <iframe
              key={v.id}
              title={`Map of ${v.name}`}
              src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full animate-fade-up border-0 md:h-full md:min-h-[360px]"
              allowFullScreen
            />
          </div>
        </div>

        {/* dress code */}
        <div className="mt-20 grid items-center gap-8 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4" data-reveal>
            {[
              { src: "/images/curated/bride-solo.webp", alt: "Gợi ý trang phục nữ", label: "Nữ" },
              { src: "/images/curated/hero-couple.webp", alt: "Gợi ý trang phục nam", label: "Nam" },
            ].map((d, i) => (
              <figure key={d.src} className={cn("relative aspect-[3/4] overflow-hidden rounded-t-full border border-[#D4AF37]/45 shadow-soft", i && "mt-10")}>
                <Photo src={d.src} alt={d.alt} fill sizes="(max-width:768px) 46vw, 24vw" className="object-cover object-[50%_15%]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16213E]/80 to-transparent p-4 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FBF9F5]">{d.label}</figcaption>
              </figure>
            ))}
          </div>
          <div data-reveal>
            <p className="eyebrow !text-[#A88635]">Dress code</p>
            <h3 className="mt-3 font-serif text-4xl text-[#1B2A4A]">Trang phục tham dự</h3>
            <p className="mt-4 leading-relaxed text-[#56637A]">
              Quý khách vui lòng mặc trang phục lịch sự. Các gam màu Châu Âu thanh lịch như Kem Ngà, Trắng, Hồng Phấn, Xanh Sage hoặc Xanh Navy rất phù hợp với không khí buổi tiệc.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5" aria-label="Màu trang phục gợi ý">
              {[
                { hex: "#F4F0EB", name: "Kem Ngà" },
                { hex: "#FFFFFF", name: "Trắng" },
                { hex: "#E2B8B8", name: "Hồng Phấn" },
                { hex: "#7F967B", name: "Sage" },
                { hex: "#1B2A4A", name: "Navy" },
              ].map((c) => (
                <span key={c.name} className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD0] bg-white px-3.5 py-1.5 text-xs text-[#1B2A4A] shadow-sm">
                  <span className="h-4 w-4 rounded-full border border-[#1B2A4A]/15" style={{ background: c.hex }} />
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* travel tips */}
        <div className="mt-20 grid gap-5 md:grid-cols-3" data-reveal-stagger>
          {wedding.travelTips.map((t, i) => (
            <div key={t.title} className="card-night p-7">
              <span className="font-serif text-4xl italic text-[#C8A253]">0{i + 1}</span>
              <h4 className="mt-3 font-serif text-2xl text-[#1B2A4A]">{t.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#56637A]">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
