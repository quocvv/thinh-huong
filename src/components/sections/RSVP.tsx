"use client";

import { useState } from "react";
import { wedding } from "@/config/wedding";
import { formatLongDate } from "@/lib/date";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/cn";

type Form = { name: string; attending: "yes" | "no" | ""; guests: number; side: string; phone: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

const initial: Form = { name: "", attending: "", guests: 1, side: "Khách nhà trai", phone: "", message: "" };

const pill = (on: boolean) =>
  cn("cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-all", on ? "border-[#1B2A4A] bg-[#1B2A4A] text-[#FBF9F5]" : "border-[#E6DDD0] bg-white text-[#1B2A4A] hover:border-[#C8A253]");

export default function RSVP() {
  const [form, setForm] = useState<Form>(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));
  const yes = form.attending === "yes";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Vui lòng nhập họ tên của bạn.");
    if (!form.attending) return setError("Vui lòng chọn trạng thái tham dự.");
    setError("");
    setStatus("sending");
    try {
      const res = await fetch(wedding.rsvp.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          attending: form.attending,
          guests: yes ? form.guests : 0,
          side: form.side,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Có lỗi xảy ra, vui lòng thử lại sau nhé.");
    }
  };

  return (
    <section id="rsvp" className="band-night">
      <div className="section max-w-3xl">
        <SectionTitle
          night
          eyebrow="R.S.V.P."
          title="Xác nhận tham dự"
          subtitle={`Vui lòng xác nhận trước ${formatLongDate(wedding.rsvp.deadline)} để Thịnh & Hương đón tiếp chu đáo nhất.`}
        />

        {status === "sent" ? (
          <div className="card-night animate-fade-up p-10 text-center">
            <p className="font-script text-6xl text-[#C8A253]">Cảm ơn bạn</p>
            <p className="mt-4 font-serif text-xl italic text-[#1B2A4A]">
              {yes
                ? `Thịnh & Hương rất mong chờ được đón tiếp ${form.name} trong ngày vui!`
                : `Rất tiếc khi ${form.name} chưa thể tham dự. Cảm ơn lời chúc phúc của bạn!`}
            </p>
            <button type="button" className="btn-outline-light mt-8" onClick={() => (setForm(initial), setStatus("idle"))}>
              Gửi thêm phản hồi khác
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-[2rem] border border-[#E6DDD0] bg-white p-6 text-[#1B2A4A] shadow-soft sm:p-10" data-reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="r-name" className="eyebrow mb-2 block">
                  Họ và tên *
                </label>
                <input id="r-name" className="field" autoComplete="name" placeholder="Nhập họ tên của bạn" value={form.name} onChange={(e) => set("name", e.target.value)} />
              </div>

              <fieldset className="sm:col-span-2">
                <legend className="eyebrow mb-3 block">Bạn có thể tham dự không? *</legend>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      ["yes", "Tham dự được"],
                      ["no", "Không thể tham dự"],
                    ] as const
                  ).map(([v, l]) => (
                    <label key={v} className={cn(pill(form.attending === v), "rounded-2xl py-4 text-center")}>
                      <input type="radio" name="attending" className="sr-only" checked={form.attending === v} onChange={() => set("attending", v)} />
                      {l}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="r-side" className="eyebrow mb-2 block">
                  Bạn là khách của
                </label>
                <select id="r-side" className="field" value={form.side} onChange={(e) => set("side", e.target.value)}>
                  {wedding.rsvp.mealOptions.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="r-phone" className="eyebrow mb-2 block">
                  Số điện thoại
                </label>
                <input id="r-phone" type="tel" className="field" placeholder="09xx xxx xxx" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>

              {yes && (
                <div className="sm:col-span-2">
                  <p className="eyebrow mb-3">Số lượng người tham dự</p>
                  <div className="flex items-center gap-3">
                    <button type="button" className="btn-outline h-11 w-11 !p-0 text-lg" onClick={() => set("guests", Math.max(1, form.guests - 1))} aria-label="Giảm số khách">
                      −
                    </button>
                    <span className="w-10 text-center font-serif text-3xl tabular-nums" aria-live="polite">
                      {form.guests}
                    </span>
                    <button type="button" className="btn-outline h-11 w-11 !p-0 text-lg" onClick={() => set("guests", Math.min(wedding.rsvp.maxGuests, form.guests + 1))} aria-label="Tăng số khách">
                      +
                    </button>
                  </div>
                </div>
              )}

              <div className="sm:col-span-2">
                <label htmlFor="r-msg" className="eyebrow mb-2 block">
                  Lời chúc gửi cô dâu &amp; chú rể
                </label>
                <textarea id="r-msg" rows={4} className="field resize-none" placeholder="Gửi những lời chúc phúc ngọt ngào đến Thịnh & Hương…" value={form.message} onChange={(e) => set("message", e.target.value)} />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm text-[#B4232C]">
                {error}
              </p>
            )}

            <div className="mt-8">
              <button type="submit" className="btn-primary w-full" disabled={status === "sending"}>
                {status === "sending" ? "Đang gửi…" : "Gửi xác nhận & lời chúc"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
