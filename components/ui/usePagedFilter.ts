"use client";

import { useState, type RefObject } from "react";

/**
 * The state behind a row of filter pills over a paged grid (services, projects, gallery): the chosen pill, the page,
 * the items that pass the pill and the ones on the current page. Choosing a pill goes back to page 1; changing page
 * scrolls back up to the pills (`top`, a ref the caller puts on the element over the grid). Without `perPage` every item that passes shows on one page.
 */
export function usePagedFilter<T>(items: T[], firstId: string, matches: (item: T, active: string) => boolean, top: RefObject<HTMLDivElement | null>, perPage?: number) {
  const [active, setActive] = useState(firstId);
  const [page, setPage] = useState(1);

  const shown = active === firstId ? items : items.filter((item) => matches(item, active));
  const size = perPage ?? Math.max(1, shown.length);
  const pageCount = Math.max(1, Math.ceil(shown.length / size));
  const current = Math.min(page, pageCount);
  const visible = shown.slice((current - 1) * size, current * size);

  return {
    active,
    current,
    pageCount,
    shown,
    visible,
    choose: (id: string) => {
      setActive(id);
      setPage(1);
    },
    goTo: (next: number) => {
      setPage(next);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  };
}
