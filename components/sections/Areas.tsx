import type { AreasData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: AreasData;
};

/**
 * Where we work. From 1024px up the heading and the regions on the left: each region a white card with its amber icon,
 * name, response time chip and its cities as small outlined chips. On the right the map, with the three headline
 * figures on a graphite strip under it. Phones and tablets: the heading, the regions (two on tablets), then the map.
 */
export const Areas = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-[5rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:gap-[1.8rem]">
            {data.regions.map((region, index) => (
              <li key={region.id} data-reveal data-reveal-delay={(index % 2) * 90} className={`min-w-0 border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 sm:p-5 lg:border-[0.0625rem] lg:p-[2.6rem] ${radius}`}>
                <div className="flex items-center gap-3 lg:gap-[1.2rem]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[4.4rem]">
                    <Icon name={region.icon} className="size-5 lg:size-[2rem]" />
                  </span>
                  <h3 className="min-w-0 flex-1 font-display text-[1.02rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{region.name}</h3>
                </div>
                <p className="mt-3 flex items-center gap-1.5 font-sans text-[0.78rem] font-semibold text-[var(--color-ok)] lg:mt-[1.4rem] lg:gap-[0.6rem] lg:text-[1.05rem]">
                  <Icon name="PiTimer" className="size-4 lg:size-[1.5rem]" />
                  {region.response}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-[1.4rem] lg:gap-[0.7rem]">
                  {region.cities.map((city) => (
                    <li key={city} className="rounded-full border border-[var(--color-border-strong)] px-2.5 py-1 font-sans text-[0.75rem] font-medium text-[var(--color-ink)] lg:border-[0.0625rem] lg:px-[1.1rem] lg:py-[0.4rem] lg:text-[1.02rem]">
                      {city}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className={`min-w-0 overflow-hidden lg:sticky lg:top-[11rem] ${radius}`}>
          <div className="relative h-[20rem] bg-[var(--color-bg-card)] lg:h-[46rem]">
            <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 grayscale-[0.6]" />
          </div>
          <dl className="grid grid-cols-3 divide-x divide-[var(--color-ink-line)] bg-[var(--color-ink)]">
            {data.facts.map((fact) => (
              <div key={fact.id} className="flex min-w-0 flex-col-reverse px-2 py-4 text-center lg:px-[1.6rem] lg:py-[2.4rem]">
                <dt className="mt-1 font-sans text-[0.68rem] leading-snug text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.02rem]">{fact.label}</dt>
                <dd className="font-display text-[1.25rem] font-bold leading-none text-[var(--color-brand)] lg:text-[2.6rem]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
