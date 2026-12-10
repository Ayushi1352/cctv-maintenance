import type { AuditData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: AuditData;
};

/** The colour of a score: green when healthy, amber when it needs work, red when at risk */
const scoreColour = (score: number) => (score >= 80 ? "bg-[var(--color-ok)]" : score >= 55 ? "bg-[var(--color-brand)]" : "bg-[var(--color-rec)]");

/**
 * The free security audit, on white. From 1024px up on the left the heading, what the report gives you (green ticks)
 * and the amber button. On the right a sample report card: the dashboard photo as its header with the overall score
 * on a graphite circle over it, then each area of the system with its score and a bar (green, amber or red), and a
 * legend line. Phones and tablets: the words, then the report.
 */
export const Audit = ({ data }: Props) => {
  if (!data) return null;
  const overall = Math.round(data.report.items.reduce((sum, item) => sum + item.score, 0) / data.report.items.length);

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul data-reveal className="mt-7 space-y-3 lg:mt-[3.6rem] lg:space-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-sans text-[0.95rem] font-medium leading-snug text-[var(--color-ink)] lg:gap-[1.2rem] lg:text-[1.25rem] lg:leading-[1.9rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-ok)] lg:size-[2rem]" />
                {point}
              </li>
            ))}
          </ul>
          <Link data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 lg:mt-[4rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
        </div>

        <div data-reveal className={`min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[0_2rem_5rem_var(--color-shadow)] lg:border-[0.0625rem] ${radius}`}>
          <div className="relative h-36 sm:h-44 lg:h-[20rem]">
            <Image src={data.report.image} alt={data.report.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[var(--color-shade)] to-[var(--color-shade-soft)]" />
            <div className="absolute inset-0 flex items-center justify-between gap-4 px-5 lg:px-[3.6rem]">
              <div className="min-w-0">
                <p className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--color-brand)] lg:text-[1rem]">{data.report.label}</p>
                <p className="mt-1 font-display text-[1.15rem] font-semibold text-[var(--color-white)] lg:mt-[0.6rem] lg:text-[2rem]">{data.report.title}</p>
                <p className="mt-0.5 font-sans text-[0.78rem] text-[var(--color-chalk-70)] lg:mt-[0.4rem] lg:text-[1.08rem]">{data.report.site}</p>
              </div>
              <p className="grid size-20 shrink-0 place-items-center rounded-full border-4 border-[var(--color-brand)] bg-[var(--color-ink)] text-center lg:size-[11rem] lg:border-[0.4rem]">
                <span>
                  <span className="block font-display text-[1.5rem] font-bold leading-none text-[var(--color-white)] lg:text-[3.2rem]">{overall}</span>
                  <span className="mt-0.5 block font-sans text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-chalk-50)] lg:mt-[0.4rem] lg:text-[0.9rem]">{data.report.scoreLabel}</span>
                </span>
              </p>
            </div>
          </div>
          <ul className="divide-y divide-[var(--color-border)] px-5 lg:px-[3.6rem]">
            {data.report.items.map((item) => (
              <li key={item.id} className="py-3.5 lg:py-[2rem]">
                <p className="flex items-center gap-2.5 font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.2rem]">
                  <Icon name={item.icon} className="size-5 shrink-0 text-[var(--color-brand-deep)] lg:size-[2rem]" />
                  <span className="min-w-0 flex-1">{item.label}</span>
                  <span className="font-display font-bold">{item.score}%</span>
                </p>
                <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-[var(--color-bg-tint)] lg:mt-[1rem] lg:h-[0.6rem]">
                  <span className={`block h-full rounded-full ${scoreColour(item.score)}`} style={{ width: `${item.score}%` }} />
                </span>
              </li>
            ))}
          </ul>
          <p className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-[var(--color-border)] bg-[var(--color-bg-tint)] px-5 py-3.5 font-sans text-[0.75rem] font-semibold text-[var(--color-text-soft)] lg:gap-x-[2.8rem] lg:border-t-[0.0625rem] lg:px-[3.6rem] lg:py-[1.8rem] lg:text-[1.02rem]">
            {data.report.legend.map((entry, index) => (
              <span key={entry} className="flex items-center gap-1.5 lg:gap-[0.6rem]">
                <span aria-hidden="true" className={`size-2.5 rounded-full lg:size-[1rem] ${["bg-[var(--color-ok)]", "bg-[var(--color-brand)]", "bg-[var(--color-rec)]"][index]}`} />
                {entry}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};
