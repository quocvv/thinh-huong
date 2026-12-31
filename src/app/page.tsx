import { ExperienceProvider } from "@/components/providers/ExperienceProvider";
import ScrollReveal from "@/components/providers/ScrollReveal";
import Loader from "@/components/intro/Loader";
import RingGate from "@/components/intro/RingGate";
import Nav from "@/components/ui/Nav";
import Hero from "@/components/sections/Hero";
import Verse from "@/components/sections/Verse";
import Story from "@/components/sections/Story";
import Aisle from "@/components/sections/Aisle";
import Countdown from "@/components/sections/Countdown";
import Schedule from "@/components/sections/Schedule";
import Venues from "@/components/sections/Venues";
import Party from "@/components/sections/Party";
import Gallery from "@/components/sections/Gallery";
import Extras from "@/components/sections/Extras";
import RSVP from "@/components/sections/RSVP";
import Footer from "@/components/sections/Footer";

/**
 * Thiệp cưới 3D Phạm Văn Thịnh & Nguyễn Lan Hương.
 */
export default function Home() {
  return (
    <ExperienceProvider>
      <Loader />
      <RingGate />
      <Nav />

      <main className="relative overflow-x-clip">
        <Hero />
        <Verse />
        <Story />
        <Aisle />
        <Countdown />
        <Schedule />
        <Venues />
        <Party />
        <Gallery />
        <div className="bg-ivory-200 pt-24">
          <Extras />
        </div>
        <RSVP />
      </main>
      <Footer />

      {/* Last, so its triggers are created after the pinned sections (correct positions). */}
      <ScrollReveal />
    </ExperienceProvider>
  );
}
