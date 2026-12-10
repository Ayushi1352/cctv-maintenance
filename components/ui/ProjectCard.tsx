import type { ProjectItem } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { radius } from "@/components/ui/classes";

type Props = {
  item: ProjectItem;
  detailsText: string;
};

/**
 * A project as a photo card (4:3.4 on phones, taller from 1024px up): a graphite fade from the foot, the category
 * on a frosted chip at the top left and the arrow on the right; at the foot the location with a pin and
 * the project's name. On hover the photo zooms in, an amber arrow button appears and "View project" slides up.
 */
export const ProjectCard = ({ item, detailsText }: Props) => (
  <Link href={item.url} className={`group relative isolate flex aspect-[4/3.4] min-w-0 flex-col justify-between overflow-hidden bg-[var(--color-ink)] p-5 lg:aspect-[4/4.4] lg:p-[2.6rem] ${radius}`}>
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-ink-deep-95)] via-[var(--color-ink-deep-30)] to-[var(--color-ink-deep-15)]" />

    <span className="flex items-start justify-between gap-3">
      <span className="rounded-full border border-[var(--color-chalk-30)] bg-[var(--color-glass)] px-3 py-1 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-chalk)] backdrop-blur-md lg:border-[0.0625rem] lg:px-[1.3rem] lg:py-[0.55rem] lg:text-[1.05rem]">
        {item.categoryLabel}
      </span>
      <span className="grid size-10 shrink-0 scale-75 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-ink)] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100 lg:size-[4.4rem]">
        <Icon name="PiArrowUpRightBold" className="size-4 lg:size-[1.7rem]" />
      </span>
    </span>

    <span className="block transition-transform duration-500 group-hover:-translate-y-1">
      <span className="flex items-center gap-1.5 font-sans text-[0.85rem] font-medium text-[var(--color-brand-light)] lg:gap-[0.6rem] lg:text-[1.15rem]">
        <Icon name="PiMapPin" className="size-3.5 shrink-0 lg:size-[1.4rem]" />
        {item.location}
      </span>
      <span className="mt-1.5 block font-display text-[1.25rem] font-semibold leading-snug text-[var(--color-white)] lg:mt-[0.7rem] lg:text-[1.85rem] lg:leading-[2.5rem]">{item.title}</span>
      <span className="mt-1 block font-sans text-[0.88rem] text-[var(--color-chalk-70)] lg:mt-[0.5rem] lg:text-[1.15rem]">
        <span className="text-[var(--color-chalk)] underline decoration-[var(--color-brand)] underline-offset-4">{detailsText}</span>
      </span>
    </span>
  </Link>
);
