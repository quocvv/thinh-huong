import { wedding } from "@/config/wedding";

const tz = wedding.timeZone;

export const formatLongDate = (iso: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: tz,
  }).format(new Date(iso));

export const formatShortDate = (iso: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: tz,
  }).format(new Date(iso));

export const formatDayMonth = (iso: string) => {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("vi-VN", { day: "2-digit", timeZone: tz }).format(d),
    month: `Th.${new Intl.DateTimeFormat("vi-VN", { month: "2-digit", timeZone: tz }).format(d)}`,
    weekday: new Intl.DateTimeFormat("vi-VN", { weekday: "long", timeZone: tz }).format(d),
  };
};

export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: tz,
  }).format(new Date(iso));

export const formatDotDate = (iso: string) => {
  const parts = new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: tz,
  })
    .formatToParts(new Date(iso))
    .filter((p) => p.type !== "literal")
    .map((p) => p.value);
  return parts.join(" · ");
};
