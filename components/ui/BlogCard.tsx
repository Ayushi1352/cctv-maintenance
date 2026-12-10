import type { BlogItem } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { radius } from "@/components/ui/classes";

type Props = {
  item: BlogItem;
  readMoreText: string;
};

/**
 * A post as a card: the photo (3:2) with the date on an amber tag at its lower left, then the category and the reading
 * time, the title (two lines at most), the opening words and "Read article" with an arrow. On hover the photo zooms in and
 * the title turns deep amber. The whole card is one link.
 */
export const BlogCard = ({ item, readMoreText }: Props) => (
  <Link
    href={item.url}
    className={`group flex h-full min-w-0 flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-border-strong)] hover:shadow-[0_1.4rem_3rem_var(--color-shadow-soft)] lg:border-[0.0625rem] ${radius}`}
  >
    <span className="relative block aspect-[3/2] overflow-hidden bg-[var(--color-ink)]">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
      <span className="absolute bottom-0 left-0 bg-[var(--color-brand)] px-3 py-1.5 font-sans text-[0.75rem] font-bold text-[var(--color-ink)] lg:px-[1.4rem] lg:py-[0.7rem] lg:text-[1rem]">{item.date}</span>
    </span>
    <span className="flex flex-1 flex-col p-5 lg:p-[2.4rem]">
      <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-brand-deep)] lg:gap-x-[1.2rem] lg:text-[0.98rem]">
        {item.category}
        <span aria-hidden="true" className="size-1 rounded-full bg-[var(--color-border-strong)]" />
        <span className="flex items-center gap-1.5 normal-case tracking-normal text-[var(--color-text-muted)] lg:gap-[0.5rem]">
          <Icon name="PiClock" className="size-3.5 lg:size-[1.2rem]" />
          {item.readTime}
        </span>
      </span>
      <span className="mt-2.5 line-clamp-2 font-display text-[1.12rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand-deep)] lg:mt-[1rem] lg:text-[1.6rem] lg:leading-[2.3rem]">
        {item.title}
      </span>
      <span className="mt-2 line-clamp-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.9rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{item.excerpt}</span>
      <span className="mt-auto inline-flex items-center gap-2 pt-4 font-sans text-[0.88rem] font-bold text-[var(--color-ink)] lg:gap-[0.7rem] lg:pt-[1.8rem] lg:text-[1.12rem]">
        {readMoreText}
        <Icon name="PiArrowRightBold" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.3rem]" />
      </span>
    </span>
  </Link>
);
