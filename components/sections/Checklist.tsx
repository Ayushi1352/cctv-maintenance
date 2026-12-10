import type { ChecklistData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ChecklistData;
  tone?: SectionTone;
};

/**
 * What a visit checks, part by part: the heading centred, then one card per part of the system (four in a row from
 * 1024px up, two on tablets, one on phones). Each card: a graphite header strip with the part's amber icon, its name and
 * the number of checks, then the checks one per line with a green tick, split by thin lines.
 */
export const Checklist = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.groups.map((group, index) => (
            <li key={group.id} data-reveal data-reveal-delay={index * 90} className={`min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:border-[0.0625rem] ${radius}`}>
              <div className="flex items-center gap-3 bg-[var(--color-ink)] px-4 py-4 lg:gap-[1.4rem] lg:px-[2.4rem] lg:py-[2.2rem]">
                <Icon name={group.icon} className="size-7 shrink-0 text-[var(--color-brand)] lg:size-[3rem]" />
                <span className="min-w-0 flex-1 font-display text-[1.02rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{group.title}</span>
                <span className="rounded-full bg-[var(--color-brand-12)] px-2.5 py-0.5 font-sans text-[0.72rem] font-bold text-[var(--color-brand)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[0.98rem]">
                  {group.items.length} {data.checksLabel}
                </span>
              </div>
              <ul className="px-4 py-2 lg:px-[2.4rem] lg:py-[1.2rem]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 border-b border-[var(--color-border)] py-3 font-sans text-[0.88rem] leading-snug text-[var(--color-text)] last:border-b-0 lg:gap-[1rem] lg:border-b-[0.0625rem] lg:py-[1.4rem] lg:text-[1.15rem] lg:leading-[1.7rem]">
                    <Icon name="PiCheckBold" className="mt-0.5 size-4 shrink-0 text-[var(--color-ok)] lg:mt-[0.15rem] lg:size-[1.5rem]" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
