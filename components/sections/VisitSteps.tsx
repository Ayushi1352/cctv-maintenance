import type { VisitStepsData, SectionTone } from "@/types/templates.types";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: VisitStepsData;
  tone?: SectionTone;
};

/**
 * A visit hour by hour. From 1024px up the photo (portrait) stays in view on
 * the left while the steps run down the right: the time on an amber chip, a graphite icon ring on a thin vertical line,
 * the title and the text. Phones and tablets: the heading, the photo (landscape), then the steps.
 */
export const VisitSteps = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-[7rem]`}>
        <div data-reveal className={`relative aspect-[4/3] overflow-hidden lg:sticky lg:top-[11rem] lg:aspect-[5/6] ${radius}`}>
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        </div>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ol className="relative mt-8 lg:mt-[4rem]">
            <span aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-[var(--color-border-strong)] lg:left-[2.6rem] lg:w-[0.0625rem]" />
            {data.items.map((item, index) => (
              <li key={item.id} data-reveal data-reveal-delay={index * 80} className="relative flex gap-4 pb-7 last:pb-0 lg:gap-[2.4rem] lg:pb-[3.6rem]">
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-brand)] lg:size-[5.2rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.3rem]" />
                </span>
                <span className="min-w-0 pt-1 lg:pt-[0.4rem]">
                  <span className="inline-block rounded-full bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-sans text-[0.72rem] font-bold text-[var(--color-brand-deep)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1rem]">{item.time}</span>
                  <span className="mt-2 block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:mt-[1rem] lg:text-[1.55rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.18rem] lg:leading-[1.95rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
