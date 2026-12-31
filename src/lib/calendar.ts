import type { WeddingEvent } from "@/config/wedding";
import { wedding } from "@/config/wedding";

/** ISO → 20270122T140000Z (UTC basic format used by Google Calendar and .ics) */
const toUtcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const title = (e: WeddingEvent) => `${e.name} · ${wedding.bride.firstName} & ${wedding.groom.firstName}`;
const details = (e: WeddingEvent) => `${e.description}\nDress code: ${e.dressCode}\n${wedding.hashtag}`;

export function googleCalendarUrl(e: WeddingEvent) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title(e),
    dates: `${toUtcStamp(e.start)}/${toUtcStamp(e.end)}`,
    details: details(e),
    location: `${e.venue}, ${e.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Escape text per RFC 5545 */
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

/** Builds and downloads an .ics file — works with Apple Calendar, Outlook and most Android calendars. */
export function downloadIcs(e: WeddingEvent) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.id}-${toUtcStamp(e.start)}@wedding-invite`,
    `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toUtcStamp(e.start)}`,
    `DTEND:${toUtcStamp(e.end)}`,
    `SUMMARY:${esc(title(e))}`,
    `DESCRIPTION:${esc(details(e))}`,
    `LOCATION:${esc(`${e.venue}, ${e.address}`)}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(title(e))}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
