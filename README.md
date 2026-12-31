# Wedding Invitation: Template 3 "Holy Matrimony"

A Christian wedding invitation with **3D bride and groom figures**, Scripture and real photos. The palette is midnight navy, ivory, dusty blue, silver and soft gold, with Playfair Display, Figtree and Parisienne fonts.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS · Three.js + @react-three/fiber + drei · GSAP ScrollTrigger · Lenis

## The experience

| # | Section | What happens |
| --- | --- | --- |
| 1 | **Loader** | Two interlocking rings draw themselves alongside a line of Scripture, then the screen closes in a circular wipe. |
| 2 | **Ring box** (3D) | A midnight-velvet box floats among sparkles. Tapping **Open the box** springs the lid, pours out light and lifts and spins the ring. Doves fly out, and the camera dives through the ring. |
| 3 | **Hero** (3D) | The **bride and groom** stand as a music-box cake topper: hand in hand under a floral arch, on a two-tier cake that sways gently. Doves circle, fireflies drift, and the scene follows the mouse or phone tilt. |
| 4 | **Scripture** | 1 Corinthians 13 lights up word by word as you scroll, over rings resting on a Bible. |
| 5 | **Our Story** | Stacking cards: each chapter sticks while the next slides over it. |
| 6 | **The Aisle** (3D, scroll-driven) | The section pins while the **3D bride walks down the aisle** of a garden ceremony at dusk, past chairs, lanterns and string lights, toward the groom. They turn to each other and join hands, light sparkles and doves are released. Captions change at each stage, ending in "I do", alongside the order of service. |
| 7 | **Countdown** | A split-flap (airport-board) clock. |
| 8 | **Schedule** | A photo timeline that draws as you scroll, with "Add to Calendar" buttons (Google, or Apple/Outlook .ics). |
| 9 | **Venues** | Ceremony and reception tabs that switch the details and Google Map, plus dress code (with photos) and travel tips. |
| 10 | **Wedding party** | Both families, bridesmaids, groomsmen and the officiant. |
| 11 | **Photo album** | A pile of polaroids: swipe the top one away or tap it for the lightbox. Thumbnails jump to any photo. |
| 12 | **Livestream & registry** | A link to watch the ceremony live, and gift registry or first-home fund links. |
| 13 | **FAQ** | A smooth accordion. |
| 14 | **RSVP** | Attendance, guests, events, meal, a **song request**, accessibility needs and a blessing, plus **Confirm on WhatsApp**. |
| 15 | **Footer** | Swinging wedding bells, Mark 10:9, monogram, a hashtag marquee and contacts. |

## Quick start

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Customising: edit one file

Everything lives in **[`src/config/wedding.ts`](src/config/wedding.ts)**: names, dates, events, Scripture verses, order of service, venues, wedding party, families, gallery, registry, livestream, FAQs, RSVP options and contacts.

- **Dates:** use ISO strings with a timezone offset, e.g. `2027-04-24T11:00:00+05:30`.
- **Photos:** the included photos are **CC0 stock images from StockSnap** (free to use, no attribution needed; see [`public/images/CREDITS.md`](public/images/CREDITS.md)). Replace them with the couple's own photos, either keeping the file names or updating the paths and `width`/`height` in the config.
- **3D figures:** the bride and groom are built in code (no model files) in [`src/components/three/figures.tsx`](src/components/three/figures.tsx). Change skin, hair, suit or gown colours in the `MAT` object at the top of that file.
- **Music:** add `public/audio/bg-music.mp3`. It never autoplays; it starts when the guest taps "Open the box". The equaliser button hides itself if the file is missing.
- **Colours:** change them in [`tailwind.config.ts`](tailwind.config.ts) (`ivory`, `midnight`, `dusty`, `silver`, `gold`, `rose`).

## RSVP submissions

The form POSTs JSON to `wedding.rsvp.endpoint`, which defaults to the built-in `/api/rsvp`. Set `RSVP_WEBHOOK_URL` (see `.env.example`) to forward each RSVP, for example to a Google Sheet through Apps Script:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([d.submittedAt, d.name, d.attending, d.guests, d.events.join(", "), d.message]);
  return ContentService.createTextOutput("ok");
}
```

The meal, song request and accessibility needs are included in the `message` field. Without a webhook, RSVPs are only logged on the server. The WhatsApp button always works.

## WhatsApp link preview

`src/app/opengraph-image.tsx` builds a 1200×630 preview from a couple photo plus the names and date. Set `NEXT_SITE_URL` to your real domain before sharing.

## Performance and accessibility

- **Quality tiers:** `high`, `low` and `2d`, chosen once at load from the device. Force one with `?quality=2d|low|high`.
- **2D fallbacks:** each 3D scene has one (CSS ring box, arched photo, ceremony photo with the order of service).
- **Runtime safety nets:**
  - **Frame rate:** if it drops, quality lowers from high to low without changing the layout.
  - **WebGL failure:** if a scene fails, a photo takes its place.
  - **Stuck intro:** if the opening animation never finishes, the invitation opens by itself after 7 seconds.
- **No downloads for 3D:** everything is procedural, there are no model files, and canvases mount lazily and pause off-screen.
- **`prefers-reduced-motion`:** native scrolling, no pinning or word-by-word animations, and the aisle shows its final "I do" state.

## Structure

```
src/
├── config/wedding.ts            ★ all couple details
├── app/                         layout (fonts + OG meta), page, globals.css, OG image, favicon, api/rsvp
├── components/
│   ├── providers/               ExperienceProvider (stage, quality, Lenis, music), ScrollReveal
│   ├── intro/                   Loader (rings), RingGate, RingBoxFallback
│   ├── three/                   SceneCanvas, figures (bride, groom, dove, floral arch),
│   │                            RingBoxScene, HeroScene (cake topper), AisleScene (scroll walk)
│   ├── sections/                Hero, Verse, Story, Aisle, Countdown, Schedule, Venues, Party,
│   │                            Gallery, Lightbox, Extras, FAQ, RSVP, Footer
│   └── ui/                      Nav, SectionTitle, Ornament, Photo, Icons
└── lib/                         date, calendar, tilt, quality, cn
public/images/                   CC0 sample photos + CREDITS.md
```
