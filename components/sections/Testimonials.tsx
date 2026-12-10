"use client";

import type { TestimonialsData } from "@/types/templates.types";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, gridOverlay, radius, sectionSpace } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: TestimonialsData;
};

/**
 * Reviews on a graphite band with the monitor grid. From 1024px up the heading, the average rating (a large figure, the
 * stars and the line under them) and the row of client photos on the left: a tap on a photo shows that review (the
 * chosen photo gets an amber ring). On the right one large review card: an amber quote mark, the words in large type,
 * the stars and the service on a chip, then the client's name and role, and round previous / next buttons.
 * Phones and tablets: the heading and rating, the card, then the photos.
 */
export const Testimonials = ({ data }: Props) => {
  const [index, setIndex] = useState(0);
  if (!data) return null;

  const count = data.items.length;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);
  const item = data.items[index];

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay} [mask-image:linear-gradient(90deg,black,transparent_70%)]`} />
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.45fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <div data-reveal className="mt-7 flex items-center gap-4 lg:mt-[3.6rem] lg:gap-[1.8rem]">
            <p className="font-display text-[2.6rem] font-bold leading-none text-[var(--color-white)] lg:text-[4.8rem]">{data.rating.toFixed(1)}</p>
            <div>
              <Stars count={data.rating} className="size-4 lg:size-[1.6rem]" />
              <p className="mt-1 max-w-[14rem] font-sans text-[0.8rem] leading-snug text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:max-w-[22rem] lg:text-[1.08rem]">{data.ratingText}</p>
            </div>
          </div>
          <ul data-reveal aria-label={data.chooseLabel} className="mt-7 flex flex-wrap gap-2.5 max-lg:hidden lg:mt-[3.6rem] lg:gap-[1.2rem]">
            {data.items.map((review, reviewIndex) => (
              <li key={review.id}>
                <button
                  type="button"
                  onClick={() => setIndex(reviewIndex)}
                  aria-label={fill(data.showLabel, { name: review.name })}
                  aria-current={reviewIndex === index ? "true" : undefined}
                  className={`relative block size-12 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-[var(--color-ink)] transition-[box-shadow,opacity] lg:size-[5.6rem] lg:ring-[0.2rem] lg:ring-offset-[0.3rem] ${
                    reviewIndex === index ? "ring-[var(--color-brand)]" : "opacity-60 ring-transparent hover:opacity-100"
                  }`}
                >
                  <Image src={review.image} alt="" fill sizes="(min-width: 1024px) 5vw, 48px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className={`relative min-w-0 border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 sm:p-8 lg:border-[0.0625rem] lg:p-[4.4rem] ${radius}`}>
          <Icon name="PiQuotesFill" className="size-10 text-[var(--color-brand)] lg:size-[5.6rem]" />
          <blockquote key={item.id} aria-live="polite" className="mt-4 min-h-[9rem] font-display text-[1.08rem] font-medium leading-[1.65] text-[var(--color-chalk)] transition-opacity duration-500 starting:opacity-0 sm:text-[1.2rem] lg:mt-[2.4rem] lg:min-h-[14rem] lg:text-[1.9rem] lg:leading-[3rem]">
            “{item.text}”
          </blockquote>
          <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-[2.8rem] lg:gap-[1.6rem]">
            <Stars count={item.stars} />
            <span className="rounded-full bg-[var(--color-brand-12)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-brand)] lg:px-[1.2rem] lg:py-[0.4rem] lg:text-[1rem]">{item.service}</span>
          </div>
          <div className="mt-6 flex flex-col gap-4 border-t border-[var(--color-ink-line)] pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-[3.2rem] lg:border-t-[0.0625rem] lg:pt-[2.8rem]">
            <div className="flex min-w-0 items-center gap-3 lg:gap-[1.4rem]">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full lg:size-[5.6rem]">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 5vw, 48px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{item.name}</span>
                <span className="block font-sans text-[0.8rem] text-[var(--color-chalk-50)] lg:text-[1.08rem]">{item.role}</span>
              </span>
            </div>
            <div className="flex shrink-0 gap-2 lg:gap-[0.8rem]">
              {[
                { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
                { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
              ].map((control) => (
                <button
                  key={control.icon}
                  type="button"
                  onClick={() => go(control.step)}
                  aria-label={control.label}
                  className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4.6rem] lg:border-[0.0625rem]"
                >
                  <Icon name={control.icon} className="size-4 lg:size-[1.6rem]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
