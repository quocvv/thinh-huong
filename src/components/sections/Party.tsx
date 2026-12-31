import { wedding } from "@/config/wedding";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Photo } from "@/components/ui/Photo";

/** Families (server component: no client JS). */
export default function Party() {
  const { weddingParty: wp, families, bride, groom } = wedding;
  const sides = [
    { person: groom.fullName, fam: families.groom, photo: wp.photos.groom, title: "Nhà trai · Chú rể" },
    { person: bride.fullName, fam: families.bride, photo: wp.photos.bride, title: "Nhà gái · Cô dâu" },
  ];

  return (
    <section id="party" className="section">
      <SectionTitle eyebrow="Với sự chúc phúc của hai bên gia đình" title="Thông tin hai gia đình" />

      <div className="grid gap-8 md:grid-cols-2" data-reveal-stagger>
        {sides.map((s) => (
          <article key={s.title} className="card overflow-hidden">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Photo src={s.photo.src} alt={s.photo.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover object-[50%_16%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16213E]/80 via-[#16213E]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FBF9F5]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E9D19E]">{s.title}</p>
                <h3 className="mt-1 font-serif text-3xl">{s.person}</h3>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A88635]">{s.fam.title}</p>
              <p className="mt-1.5 font-serif text-xl text-[#1B2A4A]">{s.fam.parents}</p>
              <p className="mt-1 text-sm text-[#56637A]">{s.fam.home}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
