import type { Metadata, Viewport } from "next";
import { Playfair_Display, Be_Vietnam_Pro, Great_Vibes } from "next/font/google";
import { wedding } from "@/config/wedding";
import { formatLongDate } from "@/lib/date";
import "./globals.css";

/* Playfair Display + Great Vibes + Be Vietnam Pro với đầy đủ subset tiếng Việt */
const serif = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
const script = Great_Vibes({
  subsets: ["latin", "vietnamese"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const { bride, groom, seo, city, weddingDate } = wedding;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title: seo.title,
  description: seo.description,
  applicationName: `${groom.firstName} & ${bride.firstName}`,
  openGraph: {
    type: "website",
    title: `Thiệp cưới ${groom.firstName} & ${bride.firstName}`,
    description: `${formatLongDate(weddingDate)} · ${city}. ${seo.description}`,
    siteName: `${groom.firstName} & ${bride.firstName}`,
    locale: "vi_VN",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#16213E",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
