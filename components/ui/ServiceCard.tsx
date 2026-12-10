import type { ServiceItem } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { radius } from "@/components/ui/classes";

type Props = {
  item: ServiceItem;
  detailsText: string;
};

/**
 * A service as a white card: the photo on top (4:3), the service's icon on
 * an amber tile overlapping the photo's lower edge, then the title, two lines of text and "View details" with an arrow.
 * On hover the card lifts, its border turns graphite and the photo zooms in slowly. The whole card is one link.
 */
export const ServiceCard = ({ item, detailsText }: Props) => (
  <Link
    href={item.url}
    className={`group flex h-full min-w-0 flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--color-ink)] hover:shadow-[0_1.4rem_3rem_var(--color-shadow)] lg:border-[0.0625rem] ${radius}`}
  >
    <span className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-ink)]">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-shade-mid)] via-transparent to-transparent" />
    </span>
    <span className="relative flex flex-1 flex-col px-5 pb-5 pt-9 lg:px-[2.4rem] lg:pb-[2.4rem] lg:pt-[4.2rem]">
      <span className="absolute -top-6 left-5 grid size-12 place-items-center rounded-md bg-[var(--color-brand)] text-[var(--color-ink)] shadow-[0_0.8rem_2rem_var(--color-shadow)] lg:-top-[3rem] lg:left-[2.4rem] lg:size-[6rem] lg:rounded-[0.8rem]">
        <Icon name={item.icon} className="size-6 lg:size-[2.8rem]" />
      </span>
      <span className="block font-display text-[1.15rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.65rem] lg:leading-[2.3rem]">{item.title}</span>
      <span className="mt-2 line-clamp-2 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.9rem] lg:text-[1.18rem] lg:leading-[1.95rem]">{item.text}</span>
      <span className="mt-auto inline-flex items-center gap-2 pt-4 font-sans text-[0.88rem] font-bold text-[var(--color-ink)] lg:gap-[0.8rem] lg:pt-[1.8rem] lg:text-[1.15rem]">
        {detailsText}
        <span className="grid size-7 place-items-center rounded-full bg-[var(--color-bg-tint)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] lg:size-[2.8rem]">
          <Icon name="PiArrowUpRightBold" className="size-3.5 transition-transform duration-300 group-hover:rotate-45 lg:size-[1.3rem]" />
        </span>
      </span>
    </span>
  </Link>
);
