"use client";

import type { IndustriesData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, pillClass, pillRow, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: IndustriesData;
};

/**
 * The sectors we look after. The heading centred, then from 1024px up a list of sectors on the left (icon, name and a
 * short label; the chosen one graphite with an amber icon) and the chosen sector on the right: its photo
 * with a figure on a frosted card, then the title, the text, the usual problems (red marks) beside
 * our answers (green ticks) and the amber button. Phones and tablets show the sectors as a sideways row of pills.
 */
export const Industries = ({ data }: Props) => {
  const [activeId, setActiveId] = useState(data?.items[0]?.id ?? "");
  if (!data) return null;
  const item = data.items.find((entry) => entry.id === activeId) ?? data.items[0];

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div className="mt-8 grid gap-6 lg:mt-[4.4rem] lg:grid-cols-[34rem_1fr] lg:gap-[3.2rem]">
          <div role="tablist" aria-label={data.label} className={`${pillRow} lg:mx-0 lg:flex-col lg:gap-[1rem] lg:overflow-visible lg:px-0`}>
            {data.items.map((entry) => {
              const selected = entry.id === item.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="industry-panel"
                  onClick={() => setActiveId(entry.id)}
                  className={`${pillClass(selected)} lg:flex lg:items-center lg:gap-[1.4rem] lg:rounded-[0.8rem] lg:p-[1.6rem] lg:text-left`}
                >
                  <span className={`hidden size-[4.4rem] shrink-0 place-items-center rounded-[0.6rem] lg:grid ${selected ? "bg-[var(--color-brand)] text-[var(--color-ink)]" : "bg-[var(--color-bg-tint)] text-[var(--color-brand-deep)]"}`}>
                    <Icon name={entry.icon} className="size-[2rem]" />
                  </span>
                  <span className="lg:min-w-0">
                    <span className="block lg:text-[1.35rem]">{entry.label}</span>
                    <span className={`hidden font-medium lg:mt-[0.2rem] lg:block lg:text-[1.02rem] ${selected ? "text-[var(--color-chalk-50)]" : "text-[var(--color-text-muted)]"}`}>{entry.stat.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div id="industry-panel" role="tabpanel" key={item.id} className={`min-w-0 overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-opacity duration-500 starting:opacity-0 lg:grid lg:grid-cols-[1fr_1.1fr] lg:border-[0.0625rem] ${radius}`}>
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-full">
              <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
              <div className="absolute bottom-4 left-4 rounded-md bg-[var(--color-glass)] px-4 py-3 backdrop-blur-md lg:bottom-[3.6rem] lg:left-[3.6rem] lg:rounded-[0.7rem] lg:px-[2rem] lg:py-[1.6rem]">
                <span className="block font-display text-[1.5rem] font-bold leading-none text-[var(--color-brand)] lg:text-[3rem]">{item.stat.value}</span>
                <span className="mt-1 block font-sans text-[0.75rem] text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.05rem]">{item.stat.label}</span>
              </div>
            </div>
            <div className="p-5 sm:p-7 lg:p-[4rem]">
              <h3 className="font-display text-[1.3rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[2.2rem] lg:leading-[2.9rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-[3rem] lg:gap-[2.4rem]">
                {[
                  { title: data.challengesTitle, list: item.challenges, icon: "PiWarningCircle", colour: "text-[var(--color-rec)]" },
                  { title: data.solutionsTitle, list: item.solutions, icon: "PiCheckCircleFill", colour: "text-[var(--color-ok)]" },
                ].map((column) => (
                  <div key={column.title} className="min-w-0">
                    <p className="font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:text-[1rem]">{column.title}</p>
                    <ul className="mt-3 space-y-2.5 lg:mt-[1.4rem] lg:space-y-[1.1rem]">
                      {column.list.map((point) => (
                        <li key={point} className="flex items-start gap-2 font-sans text-[0.88rem] leading-snug text-[var(--color-text)] lg:gap-[0.8rem] lg:text-[1.15rem] lg:leading-[1.7rem]">
                          <Icon name={column.icon} className={`mt-px size-4 shrink-0 lg:size-[1.6rem] ${column.colour}`} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-7 lg:mt-[3.6rem]`}>
                {data.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
