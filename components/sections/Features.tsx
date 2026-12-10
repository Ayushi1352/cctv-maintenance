import type { FeaturesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FeaturesData;
  tone?: "main" | "tint";
};

/**
 * A grid of short points with icons (our values on the about page): the heading centred, then cards four in a row from
 * 1024px up (two on tablets, one on phones). Each card: an icon on a pale amber tile, the title and the text. The cards
 * are white; on hover the border turns graphite and the tile fills amber.
 */
export const Features = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden ${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:gap-[2rem] lg:grid-cols-4">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 4) * 90}
              className={`group min-w-0 border p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 sm:p-6 lg:border-[0.0625rem] lg:p-[3rem] ${radius} border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-ink)] hover:shadow-[0_1.4rem_3rem_var(--color-shadow-soft)]`}
            >
              <span className="grid size-12 place-items-center rounded-md transition-colors duration-300 lg:size-[5.6rem] lg:rounded-[0.8rem] bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)]">
                <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
              </span>
              <h3 className="mt-4 font-display text-[1.08rem] font-semibold leading-snug lg:mt-[2.4rem] lg:text-[1.55rem] lg:leading-[2.2rem] text-[var(--color-ink)]">{item.title}</h3>
              <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] lg:mt-[0.9rem] lg:text-[1.18rem] lg:leading-[1.95rem] text-[var(--color-text-soft)]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
