import type { CertificationsData } from "@/types/templates.types";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: CertificationsData;
};

/**
 * Certifications and standards, on white. From 1024px up the photo on the left (with a graphite
 * strip across its foot with the badge line) and on the right the heading and the certifications two by two: an amber
 * outlined tile with the icon, the title and one line, each on a light grey card. Phones and tablets: the heading, the
 * cards (one column on phones), then the photo.
 */
export const Certifications = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-[7rem]`}>
        <div data-reveal className={`relative aspect-[4/3] overflow-hidden max-lg:order-last ${radius}`}>
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          <p className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-[var(--color-glass)] px-4 py-3 font-sans text-[0.82rem] font-semibold text-[var(--color-chalk)] backdrop-blur-md lg:gap-[1rem] lg:px-[3rem] lg:py-[2rem] lg:text-[1.2rem]">
            <Icon name="PiShieldCheck" className="size-5 shrink-0 text-[var(--color-brand)] lg:size-[2.2rem]" />
            {data.badge}
          </p>
        </div>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[4rem] lg:gap-[1.6rem]">
            {data.items.map((item, index) => (
              <li key={item.id} data-reveal data-reveal-delay={(index % 2) * 90} className={`flex min-w-0 gap-3.5 bg-[var(--color-bg-tint)] p-4 lg:gap-[1.6rem] lg:p-[2.4rem] ${radius}`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-md border border-[var(--color-brand)] text-[var(--color-brand-deep)] lg:size-[5rem] lg:rounded-[0.7rem] lg:border-[0.0625rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.3rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.4rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.85rem] leading-[1.55] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.1rem] lg:leading-[1.75rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
