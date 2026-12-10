import type { ServiceItem, ServiceOverviewData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ServiceOverviewData;
  /** the service the page is about: its photo and icon */
  service?: ServiceItem;
  /** every service, for the sidebar's list */
  services?: ServiceItem[];
};

/**
 * The top of a service's page, on white. From 1024px up the main column on the left: the service's photo (16:9) with
 * its icon on an amber tile, the heading and the text, the paragraphs, the checklist two
 * by two and three highlight figures in a row on light grey cards. On the right a sidebar that stays in view: every
 * service as a list of links (the one shown in amber) and a graphite help card with the phone number and a button.
 * Phones and tablets: the main column, then the sidebar.
 */
export const ServiceOverview = ({ data, service, services = [] }: Props) => {
  if (!data || !service) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_38rem] lg:items-start lg:gap-[5rem]`}>
        <div className="min-w-0">
          <div data-reveal className={`relative aspect-[16/9] overflow-hidden bg-[var(--color-ink)] ${radius}`}>
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-md bg-[var(--color-brand)] text-[var(--color-ink)] lg:bottom-[3rem] lg:left-[3rem] lg:size-[6.4rem] lg:rounded-[0.8rem]">
              <Icon name={service.icon} className="size-6 lg:size-[3rem]" />
            </span>
          </div>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="mt-8 lg:mt-[4.4rem]" />
          {data.paragraphs.map((paragraph) => (
            <p key={paragraph} data-reveal className="mt-4 max-w-[90rem] font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:mt-[1.8rem] lg:text-[1.22rem] lg:leading-[2.1rem]">
              {paragraph}
            </p>
          ))}
          <ul data-reveal className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:mt-[3rem] lg:gap-x-[3.2rem] lg:gap-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-sans text-[0.93rem] font-medium leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.22rem] lg:leading-[1.9rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-ok)] lg:mt-[0.1rem] lg:size-[1.9rem]" />
                {point}
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-[4rem] lg:gap-[1.6rem]">
            {data.highlights.map((item, index) => (
              <div key={item.id} data-reveal data-reveal-delay={index * 90} className={`min-w-0 border-l-[3px] border-[var(--color-brand)] bg-[var(--color-bg-tint)] px-4 py-4 lg:border-l-[0.3rem] lg:px-[2.4rem] lg:py-[2.4rem] ${radius}`}>
                <dt className="font-sans text-[0.8rem] font-medium text-[var(--color-text-soft)] lg:text-[1.1rem]">{item.label}</dt>
                <dd className="mt-1 font-display text-[1.4rem] font-bold text-[var(--color-ink)] lg:mt-[0.6rem] lg:text-[2.4rem]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="min-w-0 space-y-5 lg:sticky lg:top-[11rem] lg:space-y-[2.4rem]">
          <nav data-reveal aria-label={data.sidebar.servicesTitle} className={`border border-[var(--color-border)] bg-[var(--color-bg-tint)] p-5 lg:border-[0.0625rem] lg:p-[2.8rem] ${radius}`}>
            <p className="font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]">{data.sidebar.servicesTitle}</p>
            <ul className="mt-4 space-y-1.5 lg:mt-[2rem] lg:space-y-[0.7rem]">
              {services.map((item) => {
                const current = item.id === service.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.url}
                      aria-current={item.id === service.id ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-md px-3 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:gap-[1.2rem] lg:rounded-[0.6rem] lg:px-[1.6rem] lg:py-[1.2rem] lg:text-[1.15rem] ${
                        current ? "bg-[var(--color-brand)] text-[var(--color-ink)]" : "bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-chalk)]"
                      }`}
                    >
                      <Icon name={item.icon} className="size-[1.1rem] shrink-0 lg:size-[1.7rem]" />
                      <span className="min-w-0 flex-1">{item.title}</span>
                      <Icon name="PiCaretRightBold" className="size-3 shrink-0 transition-transform group-hover:translate-x-0.5 lg:size-[1.1rem]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div data-reveal className={`bg-[var(--color-ink)] p-5 text-[var(--color-chalk)] lg:p-[3.2rem] ${radius}`}>
            <Icon name={data.sidebar.help.icon} className="size-9 text-[var(--color-brand)] lg:size-[4.4rem]" />
            <p className="mt-3 font-display text-[1.2rem] font-semibold lg:mt-[1.8rem] lg:text-[1.8rem]">{data.sidebar.help.title}</p>
            <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{data.sidebar.help.text}</p>
            <a href={data.sidebar.help.phone.url} className="mt-4 block font-display text-[1.3rem] font-semibold text-[var(--color-brand)] transition-colors hover:text-[var(--color-brand-hover)] lg:mt-[2rem] lg:text-[2rem]">
              {data.sidebar.help.phone.text}
            </a>
            <Link href={data.sidebar.help.buttonUrl} className={`${buttonClass} ${buttonSize} mt-4 w-full lg:mt-[2rem]`}>
              {data.sidebar.help.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
