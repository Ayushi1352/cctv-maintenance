import type { CompanyData, EnquiryFormData, ContactData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, scrollMargin, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

type Props = {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
};

/**
 * The contact page, on white. From 1024px up a graphite panel on the left with the heading, every way to reach us
 * (amber icon rings; the ones with a link turn amber on hover) and the opening hours under a thin line; on the right
 * the form in a white card. Under both, the map across the full width. Phones and tablets: the panel, the form, the map.
 */
export const Contact = ({ data, form, company }: Props) => {
  if (!data) return null;
  const contacts = company.contactItems.filter((item) => item.id !== "hours");
  const hours = company.contactItems.find((item) => item.id === "hours");

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.45fr] lg:items-stretch lg:gap-[3.2rem]">
          <div data-reveal className={`flex h-full min-w-0 flex-col justify-between bg-[var(--color-ink)] p-5 sm:p-6 lg:p-[3.2rem] ${radius}`}>
            <div>
              <SectionHeading label={data.info.label} title={data.info.title} titleHighlight={data.info.titleHighlight} text={data.info.text} tone="light" />
              <ul className="mt-5 space-y-2.5 lg:mt-[2.2rem] lg:space-y-[1rem]">
                {contacts.map((item) => {
                  const body = (
                    <>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-brand-30)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:size-[4.2rem] lg:border-[0.0625rem]">
                        <Icon name={item.icon} className="size-4 lg:size-[1.9rem]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-chalk-50)] lg:text-[0.9rem]">{item.title}</span>
                        <span className="mt-0.5 block whitespace-pre-line break-words font-sans text-[0.92rem] font-semibold text-[var(--color-chalk)] lg:mt-[0.2rem] lg:text-[1.2rem]">{item.lines.join("\n")}</span>
                      </span>
                    </>
                  );
                  const row = `group flex items-center gap-3 rounded-md border border-[var(--color-ink-line)] p-2.5 transition-colors lg:gap-[1.4rem] lg:rounded-[0.7rem] lg:border-[0.0625rem] lg:p-[1.2rem]`;
                  return (
                    <li key={item.id}>
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className={`${row} hover:border-[var(--color-brand)]`}>
                          {body}
                        </a>
                      ) : (
                        <div className={row}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            {hours && (
              <div className="mt-5 flex items-start gap-3 border-t border-[var(--color-ink-line)] pt-4 lg:mt-[2rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.8rem]">
                <Icon name={hours.icon} className="mt-0.5 size-5 shrink-0 text-[var(--color-brand)] lg:size-[2rem]" />
                <p className="font-sans text-[0.88rem] leading-[1.6] text-[var(--color-chalk-70)] lg:text-[1.12rem] lg:leading-[1.8rem]">
                  <span className="block font-semibold text-[var(--color-chalk)]">{hours.title}</span>
                  <span className="whitespace-pre-line">{hours.lines.join("\n")}</span>
                </p>
              </div>
            )}
          </div>

          <div data-reveal className={`flex h-full min-w-0 flex-col justify-between border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 shadow-[0_1.6rem_4rem_var(--color-shadow-soft)] sm:p-6 lg:border-[0.0625rem] lg:p-[3.2rem] ${radius}`}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            <div className="mt-5 lg:mt-[2.2rem]">
              <EnquiryForm data={form} />
            </div>
          </div>
        </div>

        <div data-reveal className={`relative mt-6 h-[20rem] overflow-hidden bg-[var(--color-bg-tint)] lg:mt-[3.2rem] lg:h-[44rem] ${radius}`}>
          <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 grayscale-[0.6]" />
        </div>
      </div>
    </section>
  );
};
