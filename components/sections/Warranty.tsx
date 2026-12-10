import type { WarrantyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: WarrantyData;
};

/* All three cards share one build: a title with an icon, five rows of the same height split by hairlines, and a short
   note pinned to the bottom, so the cards line up row for row and end at the same height. */
const card = `flex h-full min-w-0 flex-col p-5 sm:p-6 lg:p-[3.2rem] ${radius}`;
const cardTitle = "flex items-center gap-2.5 font-display text-[1.15rem] font-semibold lg:gap-[1rem] lg:text-[1.7rem]";
const titleIcon = "size-6 shrink-0 lg:size-[2.4rem]";
const rows = "mt-4 divide-y lg:mt-[2rem]";
const row = "flex min-h-[3rem] items-center gap-2.5 py-2 font-sans text-[0.9rem] leading-snug lg:min-h-[5rem] lg:gap-[1rem] lg:py-[1rem] lg:text-[1.18rem] lg:leading-[1.8rem]";
const cardNote = "mt-auto pt-4 font-sans text-[0.8rem] leading-[1.6] lg:pt-[2rem] lg:text-[1.05rem] lg:leading-[1.7rem]";

/**
 * Our warranty, on light grey. The heading centred, then from 1024px up three columns of equal height: what is covered
 * (green ticks on a white card with a green top bar), what is not (red marks, red top bar), and how long each kind of
 * work is covered on a graphite card (the work on the left, the period in amber on the right). Phones and tablets: one
 * under another.
 */
export const Warranty = ({ data }: Props) => {
  if (!data) return null;
  const lists = [
    { ...data.covered, icon: "PiCheckCircleFill", colour: "text-[var(--color-ok)]", bar: "bg-[var(--color-ok)]" },
    { ...data.excluded, icon: "PiXCircleFill", colour: "text-[var(--color-rec)]", bar: "bg-[var(--color-rec)]" },
  ];

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2rem]">
          {lists.map((list, index) => (
            <div key={list.title} data-reveal data-reveal-delay={index * 90} className={`${card} relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:border-[0.0625rem]`}>
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 lg:h-[0.35rem] ${list.bar}`} />
              <h3 className={`${cardTitle} text-[var(--color-ink)]`}>
                <Icon name={list.icon} className={`${titleIcon} ${list.colour}`} />
                {list.title}
              </h3>
              <ul className={`${rows} divide-[var(--color-border)]`}>
                {list.items.map((point) => (
                  <li key={point} className={`${row} text-[var(--color-text)]`}>
                    <Icon name={list.icon} className={`size-[1.1rem] shrink-0 lg:size-[1.5rem] ${list.colour}`} />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
              <p className={`${cardNote} text-[var(--color-text-muted)]`}>{list.note}</p>
            </div>
          ))}
          <div data-reveal data-reveal-delay={180} className={`${card} bg-[var(--color-ink)] text-[var(--color-chalk)] md:col-span-2 lg:col-span-1`}>
            <h3 className={cardTitle}>
              <Icon name="PiShieldCheck" className={`${titleIcon} text-[var(--color-brand)]`} />
              {data.periods.title}
            </h3>
            <dl className={`${rows} divide-[var(--color-ink-line)]`}>
              {data.periods.items.map((item) => (
                <div key={item.id} className={`${row} justify-between`}>
                  <dt className="min-w-0 text-[var(--color-chalk-70)]">{item.label}</dt>
                  <dd className="shrink-0 font-display font-semibold text-[var(--color-brand)]">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className={`${cardNote} text-[var(--color-chalk-50)]`}>{data.periods.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
