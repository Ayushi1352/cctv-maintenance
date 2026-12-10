import type { SupportChannelsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: SupportChannelsData;
};

/**
 * Ways to get support, on white: the heading centred, then one card per channel (four in a row from 1024px up, two on
 * tablets, one on phones). Each card is a link: an amber icon ring, the channel, a line about it, and the action in
 * bold with an arrow. On hover the card turns graphite and its ring fills amber.
 */
export const SupportChannels = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className="min-w-0">
              <a
                href={item.url}
                {...external(item.url)}
                className={`group flex h-full flex-col border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-colors duration-300 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] sm:p-6 lg:border-[0.0625rem] lg:p-[3rem] ${radius}`}
              >
                <span className="grid size-12 place-items-center rounded-full border border-[var(--color-brand)] text-[var(--color-brand-deep)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:size-[5.6rem] lg:border-[0.0625rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
                </span>
                <span className="mt-4 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.6rem]">{item.title}</span>
                <span className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] transition-colors group-hover:text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{item.text}</span>
                <span className="mt-auto flex items-center gap-2 pt-5 font-sans text-[0.88rem] font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:gap-[0.8rem] lg:pt-[2.4rem] lg:text-[1.15rem]">
                  {item.linkText}
                  <Icon name="PiArrowRightBold" className="size-3.5 transition-transform group-hover:translate-x-1 lg:size-[1.3rem]" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
