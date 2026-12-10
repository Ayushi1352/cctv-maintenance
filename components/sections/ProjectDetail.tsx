import type { ProjectDetailData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ProjectDetailData;
};

/**
 * One project, on white. The wide photo first (21:9 from 1024px up, 4:3 on phones).
 * Then from 1024px up the story on the left (heading, the challenge / work / result as three cards with amber icons,
 * the results as large figures, the timeline as rows with an icon ring and the client's words on a light grey card
 * with an amber bar) and a graphite facts card on the right that stays in view: each fact with its icon, label and
 * value, then the amber button. Phones and tablets: the story, then the facts.
 */
export const ProjectDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className={`relative aspect-[4/3] overflow-hidden bg-[var(--color-ink)] sm:aspect-[16/9] lg:aspect-[21/9] ${radius}`}>
          <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1920px) 1700px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-[5rem] lg:grid-cols-[1fr_40rem] lg:items-start lg:gap-[6rem]">
          <div className="min-w-0">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:mt-[4rem] lg:gap-[1.8rem]">
              {data.blocks.map((block, index) => (
                <li key={block.id} data-reveal data-reveal-delay={index * 90} className={`min-w-0 border border-[var(--color-border)] p-5 lg:border-[0.0625rem] lg:p-[2.6rem] ${radius}`}>
                  <span className="grid size-11 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[5rem]">
                    <Icon name={block.icon} className="size-5 lg:size-[2.3rem]" />
                  </span>
                  <h3 className="mt-3 font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:mt-[1.8rem] lg:text-[1.5rem]">{block.title}</h3>
                  <p className="mt-1.5 font-sans text-[0.88rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{block.text}</p>
                </li>
              ))}
            </ul>

            <dl data-reveal className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-[var(--color-border)] sm:grid-cols-4 lg:mt-[4rem] lg:rounded-[0.8rem]">
              {data.results.map((item) => (
                <div key={item.id} className="flex min-w-0 flex-col-reverse justify-between bg-[var(--color-bg-tint)] px-4 py-5 lg:px-[2rem] lg:py-[2.6rem]">
                  <dt className="mt-2 font-sans text-[0.78rem] leading-snug text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.08rem]">{item.label}</dt>
                  <dd className="whitespace-nowrap font-display text-[1.45rem] font-bold leading-none text-[var(--color-ink)] lg:text-[2.4rem]">{item.value}</dd>
                </div>
              ))}
            </dl>

            <h3 data-reveal className="mt-10 font-display text-[1.25rem] font-semibold text-[var(--color-ink)] lg:mt-[5rem] lg:text-[2.2rem]">
              {data.timeline.title}
            </h3>
            <ol className="relative mt-5 lg:mt-[2.8rem]">
              <span aria-hidden="true" className="absolute bottom-5 left-[1.25rem] top-5 w-px bg-[var(--color-border-strong)] lg:left-[2.2rem] lg:w-[0.0625rem]" />
              {data.timeline.items.map((step, index) => (
                <li key={step.id} data-reveal data-reveal-delay={index * 80} className="relative flex gap-4 pb-6 last:pb-0 lg:gap-[2.2rem] lg:pb-[3rem]">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-[var(--color-brand)] bg-[var(--color-bg-main)] text-[var(--color-brand-deep)] lg:size-[4.4rem] lg:border-[0.2rem]">
                    <Icon name={step.icon} className="size-4 lg:size-[1.9rem]" />
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand-deep)] lg:text-[1rem]">{step.when}</span>
                    <span className="mt-1 block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:mt-[0.5rem] lg:text-[1.45rem]">{step.title}</span>
                    <span className="mt-1 block font-sans text-[0.88rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <figure data-reveal className={`mt-10 border-l-[3px] border-[var(--color-brand)] bg-[var(--color-bg-tint)] p-5 sm:p-7 lg:mt-[4.4rem] lg:border-l-[0.35rem] lg:p-[3.6rem] ${radius}`}>
              <Icon name="PiQuotesFill" className="size-8 text-[var(--color-brand)] lg:size-[4rem]" />
              <blockquote className="mt-3 font-display text-[1.02rem] font-medium leading-[1.65] text-[var(--color-ink)] lg:mt-[1.6rem] lg:text-[1.6rem] lg:leading-[2.6rem]">“{data.quote.text}”</blockquote>
              <figcaption className="mt-4 font-sans text-[0.88rem] text-[var(--color-text-soft)] lg:mt-[2rem] lg:text-[1.15rem]">
                <span className="font-semibold text-[var(--color-ink)]">{data.quote.name}</span> · {data.quote.role}
              </figcaption>
            </figure>
          </div>

          <aside data-reveal className={`min-w-0 bg-[var(--color-ink)] p-5 text-[var(--color-chalk)] sm:p-7 lg:sticky lg:top-[11rem] lg:p-[3.2rem] ${radius}`}>
            <p className="font-display text-[1.15rem] font-semibold lg:text-[1.7rem]">{data.info.title}</p>
            <dl className="mt-4 divide-y divide-[var(--color-ink-line)] lg:mt-[2rem]">
              {data.info.items.map((fact) => (
                <div key={fact.id} className="flex items-center gap-3 py-3.5 lg:gap-[1.4rem] lg:py-[1.8rem]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-ink-line)] text-[var(--color-brand)] lg:size-[4.4rem] lg:border-[0.0625rem]">
                    <Icon name={fact.icon} className="size-[1.1rem] lg:size-[1.8rem]" />
                  </span>
                  <span className="min-w-0">
                    <dt className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-chalk-50)] lg:text-[0.95rem]">{fact.label}</dt>
                    <dd className="font-sans text-[0.95rem] font-semibold text-[var(--color-chalk)] lg:text-[1.25rem]">{fact.value}</dd>
                  </span>
                </div>
              ))}
            </dl>
            <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-5 w-full lg:mt-[2.4rem]`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};
