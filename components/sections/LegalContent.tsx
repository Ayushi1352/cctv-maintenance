import type { LegalContentData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalContentData;
};

/**
 * A legal page (privacy, terms, cookies) on white: the numbered sections centred in a readable column. Each section:
 * a number in amber, the title, its paragraphs and, for some, a short list.
 */
export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <article className="mx-auto min-w-0 max-w-[78rem]">
          {data.items.map((item, index) => (
            <div key={item.id} id={item.id} className="mt-8 scroll-mt-28 border-t border-[var(--color-border)] pt-6 first:mt-0 first:border-t-0 first:pt-0 lg:mt-[3.2rem] lg:scroll-mt-[12rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem] lg:first:mt-0 lg:first:pt-0">
              <h2 className="flex gap-3 font-display text-[1.2rem] font-semibold text-[var(--color-ink)] lg:gap-[1.2rem] lg:text-[1.8rem]">
                <span className="text-[var(--color-brand-deep)]">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0">{item.title}</span>
              </h2>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.25rem] lg:leading-[2.2rem]">
                  {paragraph}
                </p>
              ))}
              {item.points && (
                <ul className="mt-3 space-y-2 lg:mt-[1.2rem] lg:space-y-[0.8rem]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:gap-[1rem] lg:text-[1.25rem] lg:leading-[2.2rem]">
                      <Icon name="PiCheckCircleFill" className="mt-1 size-4 shrink-0 text-[var(--color-ok)] lg:mt-[0.35rem] lg:size-[1.5rem]" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>
      </div>
    </section>
  );
};
