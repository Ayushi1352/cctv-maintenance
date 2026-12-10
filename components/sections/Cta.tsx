import type { CtaData, SectionTone } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { introSize, titleSize } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, gridOverlay, outlineButtonClass, radius, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: SectionTone;
};

/**
 * A large graphite banner on the light page. From 1024px up the words on the left (label, title with the highlight in
 * amber, text, the amber and outlined buttons, and the phone line with a ringing icon) and the cameras photo on the
 * right, fading into the graphite. Phones and tablets: the photo on top, then the words.
 */
export const Cta = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} py-8 lg:py-[var(--section-gap)]`}>
      <div className={container}>
        <div data-reveal className={`relative isolate grid overflow-hidden bg-[var(--color-ink)] lg:grid-cols-[1.15fr_1fr] ${radius}`}>
          <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
          <div className="min-w-0 px-4 py-5 sm:px-8 sm:py-8 lg:py-[6rem] lg:pl-[6rem] lg:pr-[2rem]">
            <SectionLabel label={data.label} light />
            <h2 className={`mt-2.5 break-words font-display font-semibold tracking-[-0.02em] text-[var(--color-chalk)] lg:mt-[1.4rem] ${titleSize}`}>
              {data.title} <span className="text-[var(--color-brand)]">{data.titleHighlight}</span>
            </h2>
            {data.text && <p className={`mt-2 max-w-[38rem] font-sans text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:max-w-[60rem] ${introSize}`}>{data.text}</p>}
            <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-[3.6rem] lg:gap-[1.4rem]">
              <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
                {data.primaryButton.text}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
              <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
                {data.secondaryButton.text}
              </Link>
            </div>
            <a href={data.phone.url} className="group mt-5 inline-flex items-center gap-3 lg:mt-[3.6rem] lg:gap-[1.4rem]">
              <span className="grid size-10 place-items-center rounded-full border border-[var(--color-brand-30)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:size-[5rem] lg:border-[0.0625rem]">
                <Icon name={data.phone.icon} className="size-4 lg:size-[2.2rem]" />
              </span>
              <span>
                <span className="block font-sans text-[0.78rem] text-[var(--color-chalk-50)] lg:text-[1.05rem]">{data.phone.label}</span>
                <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] transition-colors group-hover:text-[var(--color-brand)] lg:text-[1.7rem]">{data.phone.text}</span>
              </span>
            </a>
          </div>
          <div className="relative min-h-[9rem] max-lg:order-first sm:min-h-[12rem] lg:min-h-0">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[86%_50%]" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] to-transparent lg:bg-gradient-to-r" />
          </div>
        </div>
      </div>
    </section>
  );
};
