"use client";

import type { GalleryData } from "@/types/templates.types";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: GalleryData;
};

/** Photos on one page: three rows of three from 1024px up */
const PER_PAGE = 9;

/**
 * Photos from our sites. The heading centred, the pills, then a grid of photos (three in a row from 1024px up, two on
 * tablets and phones); on hover a photo darkens and its title and category show with
 * an expand icon. A tap opens the photo large over a dark backdrop with its title, a counter ("3 / 12") and round
 * previous / next / close buttons (the arrow keys and Escape work too).
 */
export const Gallery = ({ data }: Props) => {
  const top = useRef<HTMLDivElement>(null);
  const list = usePagedFilter(data?.items ?? [], data?.filters[0]?.id ?? "", (item, active) => item.category === active, top, PER_PAGE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const shown = list.shown;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((index) => (index === null ? index : (index + 1) % shown.length));
      if (event.key === "ArrowLeft") setOpenIndex((index) => (index === null ? index : (index - 1 + shown.length) % shown.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, shown.length]);

  if (!data) return null;
  const open = openIndex === null ? null : shown[openIndex];
  const labelOf = (category: string) => data.filters.find((filter) => filter.id === category)?.label ?? "";

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div ref={top} className="mt-8 scroll-mt-28 lg:mt-[4rem] lg:scroll-mt-[14rem]">
          <FilterPills filters={data.filters} active={list.active} label={data.filterLabel} onChoose={list.choose} className="sm:justify-center" />
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2rem]">
          {list.visible.map((item) => (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                onClick={() => setOpenIndex(shown.indexOf(item))}
                aria-label={fill(data.openLabel, { title: item.title })}
                className={`group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--color-ink)] text-left ${radius}`}
              >
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                <span aria-hidden="true" className="absolute inset-0 bg-[var(--color-shade-mid)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-lg:hidden lg:inset-x-[2.8rem] lg:bottom-[2.6rem]">
                  <span className="block font-sans text-[1rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand)]">{labelOf(item.category)}</span>
                  <span className="mt-[0.4rem] block font-display text-[1.5rem] font-semibold text-[var(--color-white)]">{item.title}</span>
                </span>
                <span className="absolute right-3 top-3 grid size-9 scale-75 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-ink)] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100 lg:right-[2.6rem] lg:top-[2.6rem] lg:size-[4.4rem]">
                  <Icon name="PiArrowsOutSimpleBold" className="size-4 lg:size-[1.8rem]" />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <Pagination data={data.pagination} current={list.current} count={list.pageCount} onChange={list.goTo} />
      </div>

      {open && openIndex !== null && (
        <div role="dialog" aria-modal="true" aria-label={open.title} className="fixed inset-0 z-50 flex flex-col bg-[var(--color-ink-deep-94)] p-4 transition-opacity duration-300 starting:opacity-0 lg:p-[4rem]">
          <div className="flex items-center justify-between gap-4 text-[var(--color-chalk)]">
            <p className="min-w-0 truncate font-display text-[1rem] font-semibold lg:text-[1.7rem]">
              <span className="mr-3 font-sans text-[0.8rem] text-[var(--color-brand)] lg:mr-[1.2rem] lg:text-[1.15rem]">{fill(data.counterLabel, { current: openIndex + 1, total: shown.length })}</span>
              {open.title}
            </p>
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label={data.closeLabel}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-chalk-30)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4.8rem]"
            >
              <Icon name="PiXBold" className="size-5 lg:size-[2rem]" />
            </button>
          </div>
          <div className="relative mt-4 min-h-0 flex-1 lg:mt-[2.4rem]">
            <Image key={open.id} src={open.image} alt={open.imageAlt} fill sizes="100vw" className="object-contain transition-opacity duration-300 starting:opacity-0" />
          </div>
          <div className="mt-4 flex justify-center gap-3 lg:mt-[2.4rem] lg:gap-[1.2rem]">
            {[
              { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
              { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
            ].map((control) => (
              <button
                key={control.icon}
                type="button"
                onClick={() => setOpenIndex((openIndex + control.step + shown.length) % shown.length)}
                aria-label={control.label}
                className="grid size-11 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4.8rem]"
              >
                <Icon name={control.icon} className="size-4 lg:size-[1.8rem]" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
