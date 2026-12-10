"use client";

import type { BlogGridData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BlogGridData;
};

/** Posts on one page under the featured one: two rows of three from 1024px up */
const PER_PAGE = 6;

/**
 * The blog page. First the featured post across the full width: from 1024px up the photo on the left (with a
 * "Featured" amber tag) and on a graphite panel on the right the category, the date and reading time, the title in
 * large type, the opening words and "Read article". Then the other posts as cards, three in a row from 1024px up (two on
 * tablets, one on phones), page by page with the page numbers under them.
 */
export const BlogGrid = ({ data }: Props) => {
  const [page, setPage] = useState(1);
  const top = useRef<HTMLUListElement>(null);
  if (!data) return null;

  const [featured, ...rest] = data.items;
  const pageCount = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const visible = rest.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        {featured && (
          <Link data-reveal href={featured.url} className={`group grid overflow-hidden bg-[var(--color-ink)] lg:grid-cols-[1.25fr_1fr] ${radius}`}>
            <span className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[44rem]">
              <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
              <span className="absolute left-4 top-4 rounded-full bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:left-[3rem] lg:top-[3rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1rem]">
                {data.featuredLabel}
              </span>
            </span>
            <span className="flex flex-col justify-center p-5 sm:p-8 lg:p-[5rem]">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-brand)] lg:gap-x-[1.4rem] lg:text-[1rem]">
                {featured.category}
                <span aria-hidden="true" className="size-1 rounded-full bg-[var(--color-chalk-30)]" />
                <span className="normal-case tracking-normal text-[var(--color-chalk-50)]">
                  {featured.date} · {featured.readTime}
                </span>
              </span>
              <span className="mt-3 font-display text-[1.4rem] font-semibold leading-snug text-[var(--color-chalk)] transition-colors group-hover:text-[var(--color-brand)] lg:mt-[1.6rem] lg:text-[2.8rem] lg:leading-[3.6rem]">{featured.title}</span>
              <span className="mt-3 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1.6rem] lg:text-[1.22rem] lg:leading-[2.05rem]">{featured.excerpt}</span>
              <span className="mt-5 inline-flex items-center gap-2 font-sans text-[0.9rem] font-bold text-[var(--color-chalk)] lg:mt-[3rem] lg:gap-[0.8rem] lg:text-[1.2rem]">
                {data.readMoreText}
                <Icon name="PiArrowRightBold" className="size-4 text-[var(--color-brand)] transition-transform group-hover:translate-x-1 lg:size-[1.4rem]" />
              </span>
            </span>
          </Link>
        )}

        <ul ref={top} className="mt-8 grid scroll-mt-28 gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:scroll-mt-[14rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {visible.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 90} className="min-w-0">
              <BlogCard item={item} readMoreText={data.readMoreText} />
            </li>
          ))}
        </ul>
        <Pagination data={data.pagination} current={page} count={pageCount} onChange={goTo} />
      </div>
    </section>
  );
};
