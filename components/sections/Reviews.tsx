import type { ReviewsData } from "@/types/templates.types";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ReviewsData;
};

/**
 * Every review on the testimonials page: the heading centred, then the reviews in an even grid of white cards
 * (three columns from 1024px up, two on tablets, one on phones): the stars and the service chip, the words, then the
 * client's photo, name and role aligned at the bottom after a thin line. On hover a card's border turns graphite.
 */
export const Reviews = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 90}
              className={`flex h-full min-w-0 flex-col border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-colors duration-300 hover:border-[var(--color-ink)] sm:p-6 lg:border-[0.0625rem] lg:p-[3rem] ${radius}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Stars count={item.stars} />
                <span className="rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1rem] lg:py-[0.4rem] lg:text-[0.98rem]">{item.service}</span>
              </div>
              <blockquote className="mt-4 flex-1 font-sans text-[0.93rem] leading-[1.75] text-[var(--color-text)] lg:mt-[1.8rem] lg:text-[1.2rem] lg:leading-[2.05rem]">“{item.text}”</blockquote>
              <div className="mt-5 flex items-start gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[2.4rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[2rem]">
                <span className="relative size-11 shrink-0 overflow-hidden rounded-full lg:size-[5rem]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 4vw, 44px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.4rem]">{item.name}</span>
                  <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.05rem]">{item.role}</span>
                </span>
                <Icon name="PiQuotesFill" className="size-7 shrink-0 text-[var(--color-brand)] lg:size-[3rem]" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
