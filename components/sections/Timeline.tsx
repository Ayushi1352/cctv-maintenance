import type { TimelineData, SectionTone } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
  tone?: SectionTone;
};

/**
 * Our story, the heading centred. From 1024px up the milestones run left to right along a thin line: an amber dot in a
 * ring on the line, the year in large figures, the title and the text; the last milestone's dot is filled graphite
 * ("today"). Phones and tablets: the line runs down the left with the milestones beside it.
 */
export const Timeline = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;
  const last = data.items.length - 1;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol className="relative mt-10 grid gap-8 pl-9 lg:mt-[5rem] lg:grid-cols-5 lg:gap-[3rem] lg:pl-0 lg:pt-[4rem]">
          <span aria-hidden="true" className="absolute bottom-2 left-[0.6rem] top-2 w-px bg-[var(--color-border-strong)] lg:inset-x-0 lg:bottom-auto lg:top-[0.8rem] lg:h-[0.0625rem] lg:w-auto" />
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 100} className="relative min-w-0">
              <span
                aria-hidden="true"
                className={`absolute -left-9 top-1 grid size-5 place-items-center rounded-full border-2 bg-[var(--color-bg-main)] lg:-top-[4rem] lg:left-0 lg:size-[1.8rem] lg:border-[0.2rem] ${
                  index === last ? "border-[var(--color-ink)]" : "border-[var(--color-brand)]"
                }`}
              >
                <span className={`size-2 rounded-full lg:size-[0.7rem] ${index === last ? "bg-[var(--color-ink)]" : "bg-[var(--color-brand)]"}`} />
              </span>
              <p className="font-display text-[1.8rem] font-bold leading-none tracking-[-0.02em] text-[var(--color-ink)] lg:text-[3.2rem]">{item.year}</p>
              <h3 className="mt-2 font-display text-[1.02rem] font-semibold text-[var(--color-brand-deep)] lg:mt-[1.2rem] lg:text-[1.4rem]">{item.title}</h3>
              <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
