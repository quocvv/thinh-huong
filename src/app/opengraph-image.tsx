import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";
import { formatLongDate } from "@/lib/date";

export const alt = `${wedding.groom.firstName} & ${wedding.bride.firstName} — Thiệp Cưới`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { bride, groom, weddingDate, city, hashtag, invitation } = wedding;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #10192D 0%, #16213E 52%, #243A63 100%)",
          color: "#FBF9F5",
          fontFamily: "serif",
          position: "relative",
          padding: 48,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 28,
            bottom: 28,
            left: 28,
            right: 28,
            border: "2px solid rgba(212,175,55,0.55)",
            borderRadius: 24,
            display: "flex",
          }}
        />
        <div style={{ fontSize: 20, letterSpacing: 4, textTransform: "uppercase", color: "#E9D19E", display: "flex" }}>
          {invitation.preTitle}
        </div>
        <div style={{ fontSize: 82, marginTop: 22, fontStyle: "italic", color: "#FBF9F5", display: "flex" }}>
          {groom.firstName}
        </div>
        <div style={{ fontSize: 44, color: "#E9D19E", marginTop: -4, marginBottom: -4, display: "flex" }}>
          &amp;
        </div>
        <div style={{ fontSize: 82, fontStyle: "italic", color: "#FBF9F5", display: "flex" }}>
          {bride.firstName}
        </div>
        <div style={{ fontSize: 28, marginTop: 24, color: "#FBF9F5", display: "flex" }}>
          {formatLongDate(weddingDate)}
        </div>
        <div style={{ fontSize: 18, letterSpacing: 3, textTransform: "uppercase", marginTop: 10, color: "#C5D2E4", display: "flex" }}>
          {city}
        </div>
        <div style={{ fontSize: 18, marginTop: 18, color: "#E9D19E", display: "flex" }}>
          {hashtag}
        </div>
      </div>
    ),
    size
  );
}
