import type { BeforeAfterData, SectionTone } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BeforeAfterData;
  tone?: SectionTone;
};

/**
 * The same camera before and after a service visit, side by side. From 1024px up the heading and the results as three
 * rows (an amber icon, the figure and its label) on the left; on the right the two frames on top of each other with a
 * line to drag (see CompareSlider). Phones and tablets: the heading and the results, then the frames.
 */
export const BeforeAfter = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <dl className="mt-7 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:mt-[3.6rem] lg:border-y-[0.0625rem]">
            {data.stats.map((stat, index) => (
              <div key={stat.id} data-reveal data-reveal-delay={index * 90} className="flex items-center gap-4 py-4 lg:gap-[2rem] lg:py-[2.2rem]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-brand)] lg:size-[5rem]">
                  <Icon name={stat.icon} className="size-5 lg:size-[2.3rem]" />
                </span>
                <dt className="min-w-0 flex-1 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:text-[1.2rem]">{stat.label}</dt>
                <dd className="font-display text-[1.5rem] font-bold text-[var(--color-ink)] lg:text-[2.6rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal className="min-w-0">
          <CompareSlider
            firstImage={data.beforeImage}
            firstImageAlt={data.beforeImageAlt}
            secondImage={data.afterImage}
            secondImageAlt={data.afterImageAlt}
            firstLabel={data.beforeLabel}
            secondLabel={data.afterLabel}
            handleLabel={data.handleLabel}
            className={`aspect-[14/9] ${radius}`}
          />
        </div>
      </div>
    </section>
  );
};
