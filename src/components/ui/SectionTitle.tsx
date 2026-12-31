import { Ornament } from "./Ornament";
import { cn } from "@/lib/cn";

/** Section heading: eyebrow, Playfair title with an italic last word, ornament, subtitle. */
export function SectionTitle({ eyebrow, title, subtitle, className }: { eyebrow: string; title: string; subtitle?: string; night?: boolean; className?: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <header className={cn("mb-12 text-center md:mb-16", className)}>
      <p className="eyebrow !text-[#A88635]" data-reveal>
        {eyebrow}
      </p>
      <h2 className="mt-4 font-serif text-[2.35rem] leading-[1.08] text-[#1B2A4A] sm:text-5xl md:text-6xl" data-reveal>
        {words.join(" ")} <em className="text-[#3E5A88]">{last}</em>
      </h2>
      <Ornament className="mx-auto mt-5 w-40 text-[#C8A253]" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#56637A] sm:text-base" data-reveal>
          {subtitle}
        </p>
      )}
    </header>
  );
}
