import type { ServicesData } from "@/types/templates.types";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesFilter } from "@/components/ui/ServicesFilter";
import { buttonArrow, buttonClass, buttonSize, container, gridOverlay, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ServicesData;
};

/** how many services the home page shows (the services page shows them all) */
const HOME_COUNT = 8;

/**
 * Home page: a graphite band with the monitor grid. The heading on the left and the amber "All services" button on the
 * right (under it on phones), then the first eight services in a grid (four in a row from 1024px up, two on tablets,
 * one on phones): graphite cards with the service's number in faint large figures, an amber line icon, the title, two
 * lines of text and "View details". On hover a card lifts, its border turns amber and its icon tile fills amber.
 * The services page passes filters: a light band with pills over a grid of photo cards (see ServicesFilter).
 */
export const Services = ({ data }: Props) => {
  if (!data) return null;

  if (data.filters) {
    return (
      <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
        <div className={container}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
          <ServicesFilter items={data.items} filters={data.filters} filterLabel={data.filterLabel ?? data.label} detailsText={data.detailsText} pagination={data.pagination} />
        </div>
      </section>
    );
  }

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay} [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]`} />
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0" />
          {data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} w-fit shrink-0 max-lg:hidden`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[1.8rem]">
          {data.items.slice(0, HOME_COUNT).map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 4) * 80} className="min-w-0">
              <Link
                href={item.url}
                className={`group relative flex h-full flex-col overflow-hidden border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-brand)] sm:p-6 lg:border-[0.0625rem] lg:p-[2.8rem] ${radius}`}
              >
                <span aria-hidden="true" className="absolute right-4 top-3 font-display text-[2.6rem] font-bold leading-none text-[var(--color-chalk-6)] lg:right-[2.4rem] lg:top-[2rem] lg:text-[5.4rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid size-12 place-items-center rounded-md border border-[var(--color-ink-line)] text-[var(--color-brand)] transition-colors duration-300 group-hover:border-[var(--color-brand)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:size-[5.6rem] lg:rounded-[0.8rem] lg:border-[0.0625rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.7rem]" />
                </span>
                <span className="mt-5 font-display text-[1.08rem] font-semibold leading-snug text-[var(--color-chalk)] lg:mt-[2.6rem] lg:text-[1.55rem] lg:leading-[2.2rem]">{item.title}</span>
                <span className="mt-2 line-clamp-2 font-sans text-[0.88rem] leading-[1.6] text-[var(--color-chalk-70)] lg:mt-[0.9rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{item.text}</span>
                <span className="mt-auto flex items-center gap-2 pt-5 font-sans text-[0.85rem] font-bold text-[var(--color-brand)] lg:gap-[0.7rem] lg:pt-[2.4rem] lg:text-[1.1rem]">
                  {data.detailsText}
                  <Icon name="PiArrowRightBold" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.3rem]" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:hidden">
            <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
