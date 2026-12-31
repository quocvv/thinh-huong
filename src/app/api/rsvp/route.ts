import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

export type RsvpRecord = {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  side: string;
  phone: string;
  message: string;
  submittedAt: string;
};

const DATA_FILE = path.join(process.cwd(), "data", "rsvp-submissions.json");

async function readLocalRecords(): Promise<RsvpRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalRecord(record: RsvpRecord): Promise<void> {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    const list = await readLocalRecords();
    list.unshift(record);
    await fs.writeFile(DATA_FILE, JSON.stringify(list.slice(0, 500), null, 2), "utf8");
  } catch {
    // Trên Vercel serverless filesystem là read-only: bỏ qua ghi file cục bộ, dùng RSVP_WEBHOOK_URL (Google Sheets)
  }
}

/**
 * GET /api/rsvp — Trả về danh sách lời chúc (ưu tiên đọc từ Google Sheets webhook nếu đã cấu hình,
 * fallback sang file JSON cục bộ khi chạy local).
 */
export async function GET() {
  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(`${webhook}?action=getWishes`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.wishes)) {
          return NextResponse.json({ ok: true, wishes: json.wishes });
        }
      }
    } catch {
      /* fallback below */
    }
  }

  const local = await readLocalRecords();
  const wishes = local
    .filter((r) => r.message.trim().length > 0)
    .slice(0, 50)
    .map((r) => ({
      name: r.name,
      side: r.side,
      message: r.message,
      date: new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: "Asia/Ho_Chi_Minh",
      }).format(new Date(r.submittedAt)),
    }));

  return NextResponse.json({ ok: true, wishes });
}

/**
 * POST /api/rsvp — Nhận xác nhận tham dự & lời chúc:
 * 1. Lưu cục bộ vào data/rsvp-submissions.json (khi chạy máy tính/VPS)
 * 2. Gửi thẳng sang Google Sheets qua biến môi trường RSVP_WEBHOOK_URL (khi deploy Vercel)
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Dữ liệu JSON không hợp lệ" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 120);
  const attending = body.attending === "yes" || body.attending === "no" ? body.attending : null;
  if (!name || !attending) {
    return NextResponse.json({ ok: false, error: "Vui lòng nhập họ tên và trạng thái tham dự" }, { status: 422 });
  }

  const record: RsvpRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    attending,
    guests: attending === "yes" ? Math.max(1, Math.min(20, Number(body.guests) || 1)) : 0,
    side: String(body.side ?? "Khách nhà trai").trim().slice(0, 60),
    phone: String(body.phone ?? "").trim().slice(0, 30),
    message: String(body.message ?? "").trim().slice(0, 1000),
    submittedAt: new Date().toISOString(),
  };

  await writeLocalRecord(record);

  const webhook = process.env.RSVP_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[rsvp] Google Sheets webhook error:", err);
      return NextResponse.json({ ok: false, error: "Không thể lưu lên Google Sheets" }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true, record });
}
