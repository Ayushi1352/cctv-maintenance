import type { ProcessData, SectionTone } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ProcessData;
  tone?: SectionTone;
};

/**
 * The steps of a visit, the heading centred. From 1024px up the steps sit side by side (three or four) joined by a
 * dashed line that runs through their number rings: an amber ring with the step number, then a white card with the line
 * icon, the title and the text. On hover a card's border turns graphite and its ring fills amber.
 * Tablets show two by two, phones one under another with the dashed line running down the left.
 */
export const Process = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const columns = data.steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol className={`relative mt-10 grid gap-6 sm:grid-cols-2 lg:mt-[5rem] lg:gap-[2.4rem] ${columns}`}>
          <span aria-hidden="true" className="absolute left-[1.6rem] top-4 hidden h-[calc(100%-2rem)] border-l-2 border-dashed border-[var(--color-border-strong)] max-sm:block" />
          <span aria-hidden="true" className="absolute inset-x-[12%] top-[2.6rem] hidden border-t-[0.15rem] border-dashed border-[var(--color-border-strong)] lg:block" />
          {data.steps.map((step, index) => (
            <li key={step.id} data-reveal data-reveal-delay={index * 110} className="group relative min-w-0 max-sm:pl-14 lg:text-center">
              <span className="relative z-10 grid size-[3.2rem] place-items-center rounded-full border-2 border-[var(--color-brand)] bg-[var(--color-bg-main)] font-display text-[1rem] font-bold text-[var(--color-ink)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] max-sm:absolute max-sm:left-0 max-sm:top-0 lg:mx-auto lg:size-[5.2rem] lg:border-[0.2rem] lg:text-[1.5rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div
                className={`mt-0 border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--color-ink)] group-hover:shadow-[0_1.4rem_3rem_var(--color-shadow-soft)] sm:mt-4 lg:mt-[2.4rem] lg:border-[0.0625rem] lg:p-[3rem] ${radius}`}
              >
                <Icon name={step.icon} className="size-8 text-[var(--color-brand-deep)] lg:mx-auto lg:size-[4rem]" />
                <h3 className="mt-3 font-display text-[1.08rem] font-semibold text-[var(--color-ink)] lg:mt-[1.8rem] lg:text-[1.6rem]">{step.title}</h3>
                <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.9rem] lg:text-[1.18rem] lg:leading-[1.95rem]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
