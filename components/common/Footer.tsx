import Link from "next/link";
import type { CompanyData, LinkItem, FooterData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container, gridOverlay } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
};

/**
 * Graphite, on every page, with the faint monitor grid behind it. Five columns from 1024px up: the logo, the text and
 * round social links; three link lists (picked by id from the header's links, passed in by the layout); and the contact
 * lines with their icons. Tablets put the three link lists side by side, with the logo and the contact across; phones
 * put Company and Help side by side. A thin line, then the copyright and the small links at the foot.
 */
export const Footer = ({ data, company, links }: Props) => {
  const contacts = data.contactIds
    .map((id) => company.contactItems.find((item) => item.id === id))
    .filter((item): item is CompanyData["contactItems"][number] => Boolean(item));

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-ink)] text-[var(--color-chalk-70)]">
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay} [mask-image:linear-gradient(to_bottom,black,transparent_75%)]`} />
      <div className={container}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.8fr_1.2fr] lg:gap-[4.4rem] lg:py-[5rem]">
          <div className="col-span-2 min-w-0 max-sm:order-1 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label={company.logoAlt} className="inline-block">
              <Logo company={company} className="text-[1.25rem] lg:text-[2.1rem]" />
            </Link>
            <p className="mt-[0.47rem] max-w-[28rem] font-sans text-[0.95rem] leading-[1.75] lg:mt-[0.84rem] lg:max-w-[38rem] lg:text-[1.2rem] lg:leading-[2.1rem]">{data.description}</p>
            <ul aria-label={data.socialLabel} className="mt-6 flex flex-wrap gap-2.5 lg:mt-[2.8rem] lg:gap-[1rem]">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    aria-label={link.label}
                    {...external(link.url)}
                    className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-12)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4.4rem] lg:border-[0.0625rem]"
                  >
                    <Icon name={link.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* phones and from 1024px up the lists are cells of the grid; tablets: one row, the same space between them */}
          <div className="contents sm:col-span-3 sm:flex sm:justify-between sm:gap-6 lg:contents">
            {data.linkGroups.map((group) => {
              const mobileLayout =
                group.id === "company"
                  ? "max-sm:order-2"
                  : group.id === "help"
                    ? "max-sm:order-3"
                    : "col-span-2 sm:col-span-1 max-sm:order-4";
              return (
                <div key={group.id} className={`min-w-0 ${mobileLayout}`}>
                  <p className="font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] lg:text-[1.6rem]">{group.title}</p>
                  <ul className="mt-4 space-y-3 lg:mt-[2.2rem] lg:space-y-[1.3rem]">
                    {group.linkIds.map((id) => {
                      const link = links.find((item) => item.id === id);
                      if (!link) return null;
                      return (
                        <li key={id}>
                          <Link href={link.url} className="group inline-flex items-center gap-2 font-sans text-[0.93rem] transition-colors hover:text-[var(--color-brand)] lg:gap-[0.8rem] lg:text-[1.2rem]">
                            <span aria-hidden="true" className="h-px w-0 bg-[var(--color-brand)] transition-[width] duration-300 group-hover:w-3 lg:group-hover:w-[1.2rem]" />
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="col-span-2 min-w-0 max-sm:order-5 sm:col-span-3 lg:col-span-1">
            <p className="font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] lg:text-[1.6rem]">{data.contactTitle}</p>
            <ul className="mt-4 space-y-4 lg:mt-[2.2rem] lg:space-y-[2rem]">
              {contacts.map((item) => {
                const lines = <span className="whitespace-pre-line">{item.lines.join("\n")}</span>;
                return (
                  <li key={item.id} className="flex gap-3 lg:gap-[1.4rem]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-ink-line)] text-[var(--color-brand)] lg:size-[4.2rem] lg:border-[0.0625rem]">
                      <Icon name={item.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                    </span>
                    <span className="min-w-0 font-sans text-[0.92rem] leading-[1.6] lg:text-[1.18rem] lg:leading-[1.9rem]">
                      <span className="block text-[0.74rem] font-bold uppercase tracking-[0.12em] text-[var(--color-chalk-50)] lg:text-[0.95rem]">{item.title}</span>
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className="break-words text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand)]">
                          {lines}
                        </a>
                      ) : (
                        <span className="text-[var(--color-chalk)]">{lines}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--color-ink-line)] py-6 font-sans text-[0.85rem] sm:items-center sm:text-center lg:flex-row lg:justify-between lg:border-t-[0.0625rem] lg:py-[2.6rem] lg:text-left lg:text-[1.12rem]">
          <p>
            {data.copyrightText}{" "}
            <span className="whitespace-nowrap">
              {data.poweredBy.text}{" "}
              <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand)]">
                {data.poweredBy.label}
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-center lg:gap-x-[2.8rem]">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="transition-colors hover:text-[var(--color-brand)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
