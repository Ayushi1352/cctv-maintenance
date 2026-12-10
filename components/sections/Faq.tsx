"use client";

import type { FaqData, SectionTone } from "@/types/templates.types";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FilterPills } from "@/components/ui/FilterPills";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FaqData;
  tone?: SectionTone;
};

/**
 * Questions and answers. From 1024px up the heading and a graphite help card on the left (it stays in view while the
 * list scrolls past), the questions on the right: white rows that open one at a time; the open one gets a graphite
 * border, its plus turns into a cross on an amber circle and the answer slides open. The FAQ page passes categories:
 * a row of pills over the questions that shows one topic at a time. Phones and tablets: the heading, the questions,
 * then the help card.
 */
export const Faq = ({ data, tone = "main" }: Props) => {
  const [category, setCategory] = useState(data?.categories?.[0]?.id ?? "");
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id ?? null);
  if (!data) return null;

  const items = data.categories ? data.items.filter((item) => item.category === category) : data.items;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.55fr] lg:items-start lg:gap-[7rem]`}>
        <div className="min-w-0 lg:sticky lg:top-[11rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div data-reveal className={`mt-8 bg-[var(--color-ink)] p-5 text-[var(--color-chalk)] max-lg:hidden sm:p-7 lg:mt-[4rem] lg:p-[3.2rem] ${radius}`}>
            <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-ink)] lg:size-[5.2rem]">
              <Icon name={data.help.icon} className="size-6 lg:size-[2.4rem]" />
            </span>
            <p className="mt-4 font-display text-[1.2rem] font-semibold lg:mt-[2rem] lg:text-[1.8rem]">{data.help.title}</p>
            <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.18rem] lg:leading-[1.95rem]">{data.help.text}</p>
            <Link href={data.help.buttonUrl} className={`${buttonClass} ${buttonSize} mt-5 lg:mt-[2.4rem]`}>
              {data.help.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          {data.categories && (
            <FilterPills
              filters={data.categories}
              active={category}
              label={data.label}
              onChoose={(id) => {
                setCategory(id);
                setOpenId(data.items.find((item) => item.category === id)?.id ?? null);
              }}
              className="mb-6 lg:mb-[3.2rem]"
            />
          )}
          <ul className="space-y-2.5 lg:space-y-[1.2rem]">
            {items.map((item, index) => {
              const open = openId === item.id;
              const answerId = `faq-${item.id}`;
              return (
                <li
                  key={item.id}
                  data-reveal
                  data-reveal-delay={index * 60}
                  className={`border bg-[var(--color-bg-card)] transition-[border-color,box-shadow] duration-300 lg:border-[0.0625rem] ${radius} ${
                    open ? "border-[var(--color-ink)] shadow-[0_1.2rem_3rem_var(--color-shadow-soft)]" : "border-[var(--color-border)]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className="flex w-full items-center gap-3 px-4 py-4 text-left lg:gap-[1.6rem] lg:px-[2.6rem] lg:py-[2rem]"
                    >
                      <span className="min-w-0 flex-1 font-display text-[0.98rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.42rem] lg:leading-[2.1rem]">{item.question}</span>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[3.6rem] ${
                          open ? "rotate-45 bg-[var(--color-brand)] text-[var(--color-ink)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                        }`}
                      >
                        <Icon name="PiPlusBold" className="size-3.5 lg:size-[1.4rem]" />
                      </span>
                    </button>
                  </h3>
                  <div id={answerId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-text-soft)] lg:px-[2.6rem] lg:pb-[2.4rem] lg:pr-[8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={`mt-6 flex flex-col gap-4 bg-[var(--color-ink)] p-5 text-[var(--color-chalk)] sm:flex-row sm:items-center sm:justify-between lg:hidden ${radius}`}>
            <div className="min-w-0">
              <p className="font-display text-[1.1rem] font-semibold">{data.help.title}</p>
              <p className="mt-1 font-sans text-[0.88rem] leading-[1.6] text-[var(--color-chalk-70)]">{data.help.text}</p>
            </div>
            <Link href={data.help.buttonUrl} className={`${buttonClass} ${buttonSize} shrink-0`}>
              {data.help.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
