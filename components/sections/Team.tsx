import type { TeamData, SectionTone } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, radius, sectionSpace, toneClass } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: TeamData;
  /** show only the first few members (the about page) */
  limit?: number;
  tone?: SectionTone;
};

/**
 * The team: the heading centred, then portrait cards (4:5) four in a row from 1024px up, two on tablets and one on phones.
 * Each photo fades to graphite at its foot with the name and role on it; on hover the photo zooms in and round social
 * links rise up at its right edge (always shown on touch screens). `limit` shows the first few (the About page), with
 * the outlined "Meet the team" button under them.
 */
export const Team = ({ data, limit, tone = "main" }: Props) => {
  if (!data) return null;
  const items = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {items.map((member, index) => (
            <li key={member.id} data-reveal data-reveal-delay={(index % 4) * 90} className={`group relative aspect-[4/5] min-w-0 overflow-hidden bg-[var(--color-ink)] ${radius}`}>
              <Image src={member.image} alt={member.imageAlt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink-deep-92)] via-[var(--color-ink-deep-10)] to-transparent" />
              <ul className="absolute right-2 top-2 flex flex-col gap-1.5 transition-[opacity,transform] duration-300 lg:right-[1.6rem] lg:top-[1.6rem] lg:translate-x-[1rem] lg:gap-[0.8rem] lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100">
                {member.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      aria-label={`${member.name} – ${social.label}`}
                      {...external(social.url)}
                      className="grid size-8 place-items-center rounded-full bg-[var(--color-glass)] text-[var(--color-chalk)] backdrop-blur-md transition-colors hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4rem]"
                    >
                      <Icon name={social.icon} className="size-3.5 lg:size-[1.6rem]" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-[2.4rem]">
                <span aria-hidden="true" className="mb-2 block h-[2px] w-6 bg-[var(--color-brand)] transition-[width] duration-300 group-hover:w-10 lg:mb-[1.2rem] lg:h-[0.2rem] lg:w-[3rem] lg:group-hover:w-[5rem]" />
                <h3 className="font-display text-[0.98rem] font-semibold leading-tight text-[var(--color-white)] sm:text-[1.1rem] lg:text-[1.65rem]">{member.name}</h3>
                <p className="mt-0.5 font-sans text-[0.75rem] text-[var(--color-chalk-70)] sm:text-[0.85rem] lg:mt-[0.4rem] lg:text-[1.12rem]">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
        {limit && data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:mt-[4rem]">
            <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
