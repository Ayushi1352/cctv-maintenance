"use client";

import type { OptionItem, ServiceItem, PaginationData } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { useRef } from "react";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  items: ServiceItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
};

/** Cards on one page of the services page: three rows of three from 1024px up */
const PER_PAGE = 9;

/**
 * The services page's pills and cards: the first pill ("All") shows every service, the others only the services whose
 * `categories` hold that pill's id. Three columns from 1024px up, two on tablets, one on phones. With `pagination`,
 * the cards come `PER_PAGE` at a time with the page numbers under them.
 */
export const ServicesFilter = ({ items, filters, filterLabel, detailsText, pagination }: Props) => {
  const top = useRef<HTMLDivElement>(null);
  const list = usePagedFilter(items, filters[0]?.id ?? "", (item, active) => item.categories.includes(active), top, pagination ? PER_PAGE : undefined);

  return (
    <>
      <div ref={top} className="mt-8 scroll-mt-28 lg:mt-[4rem] lg:scroll-mt-[14rem]">
        <FilterPills filters={filters} active={list.active} label={filterLabel} onChoose={list.choose} className="sm:justify-center" />
      </div>
      <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-x-[2.4rem] lg:gap-y-[3.2rem]">
        {list.visible.map((item) => (
          <li key={item.id} className="min-w-0">
            <ServiceCard item={item} detailsText={detailsText} />
          </li>
        ))}
      </ul>
      {pagination && <Pagination data={pagination} current={list.current} count={list.pageCount} onChange={list.goTo} />}
    </>
  );
};
