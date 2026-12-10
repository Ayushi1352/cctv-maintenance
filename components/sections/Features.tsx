import type { FeaturesData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, gridOverlay, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FeaturesData;
  tone?: SectionTone;
  columns?: 3 | 4;
};

/**
 * A grid of short points with icons (our values, perks, common faults, devices, monitoring features, promises): the
 * heading centred, then cards three or four in a row from 1024px up (two on tablets, one on phones). Each card: an icon
 * on a tile, the title and the text. On white and light grey the cards are white with a pale amber tile, and on hover
 * the border turns graphite and the tile fills amber; on graphite the cards are graphite with an amber outline tile.
 * An optional note closes the section, centred under a thin line.
 */
export const Features = ({ data, tone = "main", columns = 3 }: Props) => {
  if (!data) return null;
  const dark = tone === "dark";
  const grid = columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <section className={`relative isolate overflow-hidden ${toneClass(tone)} ${sectionSpace}`}>
      {dark && <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay} [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]`} />}
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone={dark ? "light" : "dark"} />
        <ul className={`mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:gap-[2rem] ${grid}`}>
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % columns) * 90}
              className={`group min-w-0 border p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 sm:p-6 lg:border-[0.0625rem] lg:p-[3rem] ${radius} ${
                dark
                  ? "border-[var(--color-ink-line)] bg-[var(--color-ink-card)] hover:border-[var(--color-brand)]"
                  : "border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-ink)] hover:shadow-[0_1.4rem_3rem_var(--color-shadow-soft)]"
              }`}
            >
              <span
                className={`grid size-12 place-items-center rounded-md transition-colors duration-300 lg:size-[5.6rem] lg:rounded-[0.8rem] ${
                  dark
                    ? "border border-[var(--color-ink-line)] text-[var(--color-brand)] group-hover:border-[var(--color-brand)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:border-[0.0625rem]"
                    : "bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)]"
                }`}
              >
                <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
              </span>
              <h3 className={`mt-4 font-display text-[1.08rem] font-semibold leading-snug lg:mt-[2.4rem] lg:text-[1.55rem] lg:leading-[2.2rem] ${dark ? "text-[var(--color-chalk)]" : "text-[var(--color-ink)]"}`}>{item.title}</h3>
              <p className={`mt-1.5 font-sans text-[0.9rem] leading-[1.65] lg:mt-[0.9rem] lg:text-[1.18rem] lg:leading-[1.95rem] ${dark ? "text-[var(--color-chalk-70)]" : "text-[var(--color-text-soft)]"}`}>{item.text}</p>
            </li>
          ))}
        </ul>
        {data.note && (
          <p
            data-reveal
            className={`mx-auto mt-8 max-w-[44rem] border-t pt-6 text-center font-sans text-[0.88rem] leading-[1.65] lg:mt-[4rem] lg:max-w-[80rem] lg:border-t-[0.0625rem] lg:pt-[3rem] lg:text-[1.18rem] lg:leading-[1.95rem] ${
              dark ? "border-[var(--color-ink-line)] text-[var(--color-chalk-70)]" : "border-[var(--color-border)] text-[var(--color-text-soft)]"
            }`}
          >
            {data.note}
          </p>
        )}
      </div>
    </section>
  );
};
