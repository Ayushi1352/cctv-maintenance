import type { NotFoundData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buttonArrow, buttonClass, buttonSize, gridOverlay, outlineButtonClass } from "@/components/ui/classes";

type Props = {
  data?: NotFoundData;
};

/**
 * The page for a missing address, like a camera that has lost its signal: a grey camera photo under a deep graphite
 * shade and the monitor grid. Centred: a very large "404" with only
 * its outline drawn in amber, the label, the title (the highlight in amber), the text, and the amber "Back to Home" and
 * outlined "Contact Us" buttons.
 */
export const NotFound = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className="relative isolate flex w-full flex-1 items-center overflow-hidden bg-[var(--color-ink)]">
      <Image src={data.image} alt={data.imageAlt} fill priority sizes="100vw" className="-z-30 object-cover opacity-40 grayscale" />
      <span aria-hidden="true" className="absolute inset-0 -z-20 bg-[var(--color-shade)]" />
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
      <div className="mx-auto flex w-full max-w-[44rem] flex-col items-center px-6 pb-[var(--section-gap)] pt-32 text-center sm:pt-40 lg:max-w-[96rem] lg:px-[6rem] lg:pt-[19rem]">
        <p
          aria-hidden="true"
          className="font-display text-[7rem] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--color-brand)] sm:text-[9.5rem] lg:text-[16rem] lg:[-webkit-text-stroke:0.18rem_var(--color-brand)]"
        >
          {data.code}
        </p>
        <div className="mt-5 lg:mt-[2.4rem]">
          <SectionLabel label={data.label} light center />
        </div>
        <h1 className="mt-4 break-words font-display text-[length:clamp(1.35rem,5.8vw,2.35rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--color-chalk)] [text-wrap:balance] lg:mt-[2rem] lg:text-[3.6rem] lg:leading-[1.2]">
          {data.title} <span className="text-[var(--color-brand)]">{data.titleHighlight}</span>
        </h1>
        <p className="mt-4 max-w-[34rem] font-sans text-base leading-[1.75] text-[var(--color-chalk-70)] lg:mt-[2rem] lg:max-w-[60rem] lg:text-[1.35rem] lg:leading-[2.3rem]">{data.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-[3.6rem] lg:gap-[1.6rem]">
          <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
            {data.primaryButton.text}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
          <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
            {data.secondaryButton.text}
          </Link>
        </div>
      </div>
    </section>
  );
};
