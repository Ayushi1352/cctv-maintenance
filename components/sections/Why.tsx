import type { WhyData } from "@/types/templates.types";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: WhyData;
};

/**
 * Why us, on white. From 1024px up the heading and the reasons on the left, the photo on the right.
 * The reasons: six rows two by two, each with an amber icon in a pale ring, the title and the text, split by thin lines.
 * The photo (portrait) has, over its lower left corner, a graphite card with a large amber
 * figure (the response time) and its label, and over the upper right a small green "guarantee" chip.
 * Phones and tablets: the heading, the photo, then the reasons (one column on phones).
 */
export const Why = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-stretch lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 grid border-t border-[var(--color-border)] sm:grid-cols-2 lg:mt-[4rem] lg:border-t-[0.0625rem]">
            {data.items.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={(index % 2) * 90}
                className={`flex min-w-0 gap-4 border-b border-[var(--color-border)] py-5 lg:gap-[1.8rem] lg:border-b-[0.0625rem] lg:py-[2.6rem] ${index % 2 ? "sm:pl-6 lg:pl-[3rem]" : "sm:border-r sm:pr-6 lg:border-r-[0.0625rem] lg:pr-[3rem]"}`}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-brand-30)] bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[5rem] lg:border-[0.0625rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.3rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.02rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.15rem] lg:leading-[1.85rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-[32rem] pb-8 pl-8 max-lg:order-first sm:max-w-[36rem] lg:max-w-none lg:pl-[4rem]">
          <div className={`relative aspect-[5/6] overflow-hidden lg:absolute lg:inset-y-0 lg:left-[4rem] lg:right-0 lg:aspect-auto ${radius}`}>
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 34vw, (min-width: 640px) 36rem, 90vw" className="object-cover" />
            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-[var(--color-ok)] px-3 py-1.5 font-sans text-[0.72rem] font-bold text-[var(--color-white)] lg:right-[2.4rem] lg:top-[2.4rem] lg:gap-[0.6rem] lg:px-[1.4rem] lg:py-[0.7rem] lg:text-[1rem]">
              <Icon name="PiSealCheck" className="size-4 lg:size-[1.5rem]" />
              {data.chip}
            </span>
          </div>
          <div className={`absolute bottom-0 left-0 w-40 bg-[var(--color-ink)] p-4 shadow-[0_1.6rem_4rem_var(--color-shadow)] sm:w-48 lg:w-[22rem] lg:p-[2.6rem] ${radius}`}>
            <span className="block font-display text-[2rem] font-bold leading-none text-[var(--color-brand)] lg:text-[4.4rem]">{data.badge.value}</span>
            <span className="mt-2 block font-sans text-[0.78rem] leading-snug text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.12rem] lg:leading-[1.7rem]">{data.badge.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
