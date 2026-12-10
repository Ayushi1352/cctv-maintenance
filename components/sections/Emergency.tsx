import type { EmergencyData } from "@/types/templates.types";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, gridOverlay, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: EmergencyData;
};

/**
 * The 24/7 emergency line, on graphite with the monitor grid. From 1024px up on the left: the heading, a large red call
 * button with a pulsing ring and the number, a WhatsApp line, and the response times as a small table (zone, time)
 * on a graphite card. On the right the technician photo and a frosted card
 * at its foot with the figure of the average arrival time. Phones and tablets: the words, then the photo.
 */
export const Emergency = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
      <div className={`${container} grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <div data-reveal className="mt-7 flex flex-wrap items-center gap-4 lg:mt-[3.6rem] lg:gap-[2.4rem]">
            <a href={data.call.url} className="group inline-flex max-w-full items-center gap-3 rounded-full bg-[var(--color-rec)] py-2 pl-2 pr-6 text-[var(--color-white)] transition-transform hover:scale-[1.02] lg:gap-[1.4rem] lg:py-[0.8rem] lg:pl-[0.8rem] lg:pr-[3.2rem]">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-rec)] lg:size-[5.6rem]">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[var(--color-white)] opacity-40 motion-reduce:hidden" />
                <Icon name="PiPhoneCall" className="relative size-5 lg:size-[2.6rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] opacity-85 lg:text-[0.98rem]">{data.call.label}</span>
                <span className="block whitespace-nowrap font-display text-[1.2rem] font-bold lg:text-[2.1rem]">{data.call.text}</span>
              </span>
            </a>
            <a href={data.whatsapp.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand)] lg:gap-[0.8rem] lg:text-[1.25rem]">
              <Icon name="PiWhatsappLogo" className="size-6 text-[var(--color-ok-light)] lg:size-[2.4rem]" />
              {data.whatsapp.text}
            </a>
          </div>
          <div data-reveal className={`mt-8 border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] lg:mt-[4rem] lg:border-[0.0625rem] ${radius}`}>
            <p className="flex items-center gap-2 border-b border-[var(--color-ink-line)] px-4 py-3 font-sans text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[var(--color-brand)] lg:gap-[0.8rem] lg:border-b-[0.0625rem] lg:px-[2.8rem] lg:py-[1.8rem] lg:text-[1rem]">
              <Icon name="PiTimer" className="size-4 lg:size-[1.6rem]" />
              {data.times.title}
            </p>
            <dl className="divide-y divide-[var(--color-ink-line)]">
              {data.times.items.map((row) => (
                <div key={row.id} className="flex items-center justify-between gap-4 px-4 py-3 font-sans text-[0.88rem] lg:px-[2.8rem] lg:py-[1.6rem] lg:text-[1.2rem]">
                  <dt className="min-w-0 text-[var(--color-chalk-70)]">{row.label}</dt>
                  <dd className="shrink-0 font-semibold text-[var(--color-chalk)]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-reveal className={`relative aspect-[4/3] overflow-hidden lg:aspect-[5/5.4] ${radius}`}>
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-6 bottom-6 flex items-center gap-3 rounded-md bg-[var(--color-glass)] p-3 backdrop-blur-md lg:inset-x-[4rem] lg:bottom-[4rem] lg:gap-[1.6rem] lg:rounded-[0.7rem] lg:p-[2rem]">
            <span className="font-display text-[1.6rem] font-bold leading-none text-[var(--color-brand)] lg:text-[3.6rem]">{data.badge.value}</span>
            <span className="font-sans text-[0.8rem] leading-snug text-[var(--color-chalk-70)] lg:text-[1.15rem]">{data.badge.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
