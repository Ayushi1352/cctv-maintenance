"use client";

import type { OpeningsData } from "@/types/templates.types";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: OpeningsData;
};

/**
 * Open roles on the careers page: the heading on the left and the number of open roles on the right, then one white row
 * per role (title, then type, place and experience as small chips with icons). A row opens to show what the job
 * involves and what we look for, two lists side by side, and the amber "Apply now" link that jumps to the form. One
 * row is open at a time; the open row gets a graphite border.
 */
export const Openings = ({ data }: Props) => {
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id ?? null);
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          <p data-reveal className="flex shrink-0 items-center gap-3 lg:gap-[1.2rem]">
            <span className="font-display text-[2.4rem] font-bold leading-none text-[var(--color-ink)] lg:text-[4.4rem]">{String(data.items.length).padStart(2, "0")}</span>
            <span className="font-sans text-[0.85rem] font-semibold leading-tight text-[var(--color-text-soft)] lg:text-[1.15rem]">{data.countLabel}</span>
          </p>
        </div>
        <ul className="mt-8 space-y-3 lg:mt-[4rem] lg:space-y-[1.4rem]">
          {data.items.map((job, index) => {
            const open = openId === job.id;
            const panelId = `job-${job.id}`;
            return (
              <li
                key={job.id}
                data-reveal
                data-reveal-delay={index * 70}
                className={`border bg-[var(--color-bg-card)] transition-[border-color] duration-300 lg:border-[0.0625rem] ${radius} ${open ? "border-[var(--color-ink)]" : "border-[var(--color-border)]"}`}
              >
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenId(open ? null : job.id)} className="flex w-full items-center gap-4 p-4 text-left sm:p-5 lg:gap-[2.4rem] lg:p-[2.8rem]">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.65rem]">{job.title}</span>
                      <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 lg:mt-[1rem] lg:gap-x-[2.4rem]">
                        {job.facts.map((fact) => (
                          <span key={fact.id} className="flex items-center gap-1.5 font-sans text-[0.8rem] font-medium text-[var(--color-text-soft)] lg:gap-[0.6rem] lg:text-[1.1rem]">
                            <Icon name={fact.icon} className="size-4 text-[var(--color-brand-deep)] lg:size-[1.5rem]" />
                            {fact.text}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-300 lg:size-[4rem] ${open ? "rotate-180 bg-[var(--color-brand)] text-[var(--color-ink)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"}`}>
                      <Icon name="PiCaretDownBold" className="size-4 lg:size-[1.5rem]" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--color-border)] px-4 pb-5 pt-4 sm:px-5 lg:border-t-[0.0625rem] lg:px-[2.8rem] lg:pb-[3rem] lg:pt-[2.6rem]">
                      <p className="font-sans text-[0.9rem] leading-[1.7] text-[var(--color-text-soft)] lg:text-[1.2rem] lg:leading-[2rem]">{job.text}</p>
                      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:mt-[2.4rem] lg:gap-[4rem]">
                        {[
                          { title: data.dutiesTitle, list: job.duties },
                          { title: data.needsTitle, list: job.needs },
                        ].map((column) => (
                          <div key={column.title} className="min-w-0">
                            <p className="font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:text-[1rem]">{column.title}</p>
                            <ul className="mt-3 space-y-2 lg:mt-[1.4rem] lg:space-y-[1rem]">
                              {column.list.map((point) => (
                                <li key={point} className="flex items-start gap-2 font-sans text-[0.88rem] leading-snug text-[var(--color-text)] lg:gap-[0.8rem] lg:text-[1.15rem] lg:leading-[1.7rem]">
                                  <Icon name="PiCheckBold" className="mt-0.5 size-4 shrink-0 text-[var(--color-ok)] lg:size-[1.5rem]" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <a href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 lg:mt-[3rem]`}>
                        {data.buttonText}
                        <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
