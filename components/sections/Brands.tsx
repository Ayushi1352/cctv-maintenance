import type { BrandsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BrandsData;
};

/**
 * The brands we service: the heading centred, then one tile per brand (four in a row from 1024px up, three on tablets,
 * two on phones): the brand's name in large bold capitals, what we service for it as small chips and, at the foot,
 * a green "Spares in stock" or grey "Spares on order" line. On hover a tile's border turns graphite and an amber bar
 * grows along its top. The disclaimer closes the section.
 */
export const Brands = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.items.map((brand, index) => (
            <li
              key={brand.id}
              data-reveal
              data-reveal-delay={(index % 4) * 70}
              className={`group relative flex min-w-0 flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 transition-colors duration-300 hover:border-[var(--color-ink)] sm:p-5 lg:border-[0.0625rem] lg:p-[2.8rem] ${radius}`}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--color-brand)] transition-transform duration-300 group-hover:scale-x-100 lg:h-[0.3rem]" />
              <h3 className="break-words font-display text-[1.05rem] font-bold uppercase tracking-[0.04em] text-[var(--color-ink)] sm:text-[1.2rem] lg:text-[2rem]">{brand.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-[1.6rem] lg:gap-[0.6rem]">
                {brand.products.map((product) => (
                  <li key={product} className="rounded-full bg-[var(--color-bg-tint)] px-2 py-0.5 font-sans text-[0.7rem] font-semibold text-[var(--color-text-soft)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[0.98rem]">
                    {product}
                  </li>
                ))}
              </ul>
              <p className={`mt-auto flex items-center gap-1.5 pt-4 font-sans text-[0.72rem] font-semibold lg:gap-[0.6rem] lg:pt-[2.4rem] lg:text-[1.02rem] ${brand.inStock ? "text-[var(--color-ok)]" : "text-[var(--color-text-muted)]"}`}>
                <Icon name={brand.inStock ? "PiPackage" : "PiClock"} className="size-4 shrink-0 lg:size-[1.5rem]" />
                {brand.inStock ? data.inStockLabel : data.onOrderLabel}
              </p>
            </li>
          ))}
        </ul>
        <p data-reveal className="mx-auto mt-8 max-w-[46rem] text-center font-sans text-[0.78rem] leading-[1.6] text-[var(--color-text-muted)] lg:mt-[3.6rem] lg:max-w-[90rem] lg:text-[1.05rem] lg:leading-[1.8rem]">
          {data.note}
        </p>
      </div>
    </section>
  );
};
