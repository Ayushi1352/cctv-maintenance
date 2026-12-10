"use client";

import type { OptionItem, PaginationData, ProjectItem } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useRef } from "react";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  items: ProjectItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
};

/** Cards on one page of the projects page: two rows of four from 1024px up */
const PER_PAGE = 8;

/**
 * The projects page's pills and grid: the first pill shows every project, the others only the projects of that
 * `category`. Four columns from 1024px up, two on tablets, one on phones. With `pagination` the cards come `PER_PAGE`
 * at a time with the page numbers under them.
 */
export const ProjectsFilter = ({ items, filters, filterLabel, detailsText, pagination }: Props) => {
  const top = useRef<HTMLDivElement>(null);
  const list = usePagedFilter(items, filters[0]?.id ?? "", (item, active) => item.category === active, top, pagination ? PER_PAGE : undefined);

  return (
    <>
      <div ref={top} className="mt-8 scroll-mt-28 lg:mt-[4rem] lg:scroll-mt-[14rem]">
        <FilterPills filters={filters} active={list.active} label={filterLabel} onChoose={list.choose} />
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-4 lg:gap-[1.8rem]">
        {list.visible.map((item) => (
          <li key={item.id} className="min-w-0">
            <ProjectCard item={item} detailsText={detailsText} />
          </li>
        ))}
      </ul>
      {pagination && <Pagination data={pagination} current={list.current} count={list.pageCount} onChange={list.goTo} />}
    </>
  );
};
