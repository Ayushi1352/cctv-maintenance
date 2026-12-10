import type { AboutUsData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, scrollMargin, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: AboutUsData;
  showButton?: boolean;
};

/**
 * On white. From 1024px up the photos on the left and the words on the right.
 * The photos: the main photo, a smaller landscape photo over its lower right
 * corner in a white frame, and a graphite tile over its upper right corner with the years in large amber figures.
 * The words: the heading, four short features two by two (an amber line icon, the title and one line), then the amber
 * button beside the founder's name and role (the About page itself leaves out the button, which leads to it).
 * Phones and tablets: the photos first, then the words; one column of features on phones.
 */
export const AboutUs = ({ data, showButton = true }: Props) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${sectionSpace} ${scrollMargin}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-[6rem]`}>
        <div data-reveal className="relative mx-auto w-full max-w-[34rem] pb-10 pr-8 sm:max-w-[40rem] lg:max-w-none lg:pb-[4.5rem] lg:pr-[7.5rem]">
          <div className={`relative aspect-[5/4.2] overflow-hidden ${radius}`}>
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(min-width: 1024px) 36vw, (min-width: 640px) 40rem, 90vw" className="object-cover" />
          </div>
          <div className={`absolute bottom-0 right-0 aspect-[4/3] w-[46%] overflow-hidden border-[6px] border-[var(--color-bg-main)] lg:border-[0.8rem] ${radius}`}>
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
          </div>
          <div className={`absolute right-0 top-4 flex w-28 flex-col bg-[var(--color-ink)] p-3 sm:w-32 lg:top-[2.4rem] lg:w-[15rem] lg:p-[2rem] ${radius}`}>
            <span className="font-display text-[2rem] font-bold leading-none text-[var(--color-brand)] sm:text-[2.4rem] lg:text-[4.4rem]">{data.badge.value}</span>
            <span className="mt-1.5 font-sans text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.1em] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1rem]">{data.badge.label}</span>
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-[2.4rem] lg:gap-x-[3.2rem] lg:gap-y-[2rem]">
            {data.features.map((item, index) => (
              <li key={item.id} data-reveal data-reveal-delay={index * 80} className="flex min-w-0 gap-3.5 lg:gap-[1.6rem]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[5rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.3rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.45rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.15rem] lg:leading-[1.85rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[var(--color-border)] pt-5 lg:mt-[2.6rem] lg:gap-x-[4rem] lg:border-t-[0.0625rem] lg:pt-[2.2rem]">
            {showButton && (
              <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
                {data.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            )}
            <p className="flex items-center gap-3 lg:gap-[1.4rem]">
              <span className="grid size-11 place-items-center rounded-full bg-[var(--color-ink)] font-display text-[0.95rem] font-bold text-[var(--color-brand)] lg:size-[5rem] lg:text-[1.5rem]">{data.founder.initials}</span>
              <span>
                <span className="block font-display text-[1.02rem] font-semibold text-[var(--color-ink)] lg:text-[1.45rem]">{data.founder.name}</span>
                <span className="block font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:text-[1.08rem]">{data.founder.role}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
