"use client";

import type { HeroData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, gridOverlay, outlineButtonClass } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { fill } from "@/components/ui/text";

type Props = {
  data?: HeroData;
};

/** how long each slide stays before the next one fades in */
const SLIDE_TIME = 3000;

/**
 * The home page banner, framed like a live camera feed: a full-width photo slider under a graphite shade (solid on the
 * left, clearing to the right), and the faint monitor grid. On the left the
 * label, the large white title (its second part in amber, on its own line), the text, and the amber and outlined
 * buttons. The slides fade into each other every few seconds (not with reduced motion, and not while the pointer is over
 * the banner).
 * At the foot: the slide number ("01 / 03") with small bars to pick a slide, and round previous / next buttons.
 */
export const HeroSection = ({ data }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.slides.length ?? 0;

  useEffect(() => {
    if (count < 2 || paused || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), SLIDE_TIME);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  if (!data) return null;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);
  const slide = data.slides[index];

  return (
    <section
      aria-roledescription="carousel"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setPaused(false);
      }}
      className="relative isolate overflow-hidden bg-[var(--color-ink)]"
    >
      {data.slides.map((item, slideIndex) => (
        <div key={item.id} aria-hidden={slideIndex !== index} className={`absolute inset-0 -z-30 transition-opacity duration-1000 ${slideIndex === index ? "opacity-100" : "opacity-0"}`}>
          <Image src={item.image} alt={item.imageAlt} fill priority={slideIndex === 0} sizes="100vw" className="object-cover" />
        </div>
      ))}
      <span aria-hidden="true" className="absolute inset-0 -z-20 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-shade)_0%,var(--color-shade-mid)_45%,var(--color-shade-soft)_100%)]" />
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />

      <div className={`${container} relative flex min-h-[36rem] flex-col justify-end pb-5 pt-28 sm:min-h-[40rem] lg:min-h-[68rem] lg:pb-[2.8rem] lg:pt-[15.5rem]`}>
        <div key={slide.id} aria-live="polite" className="min-w-0 max-w-[44rem] transition-[opacity,transform] duration-700 starting:translate-y-4 starting:opacity-0 lg:max-w-[74rem]">
          <p className="flex items-center gap-2.5 font-sans text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[var(--color-brand)] lg:gap-[1rem] lg:text-[1.05rem]">
            <span aria-hidden="true" className="h-[2px] w-6 bg-[var(--color-brand)] lg:w-[3rem]" />
            {data.label}
          </p>
          <h1 className="mt-3 break-words font-display text-[length:clamp(1.38rem,6.1vw,2.55rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-white)] md:text-[2.75rem] lg:mt-[1.6rem] lg:text-[5.6rem] lg:leading-[1.08]">
            {slide.title}
            <span className="block text-[var(--color-brand)]">{slide.titleHighlight}</span>
          </h1>
          <p className="mt-4 max-w-[34rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[2rem] lg:max-w-[58rem] lg:text-[1.35rem] lg:leading-[2.25rem]">{slide.text}</p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-[3.2rem] lg:gap-[1.2rem]">
            <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
              {data.primaryButton.text}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
              <Icon name="PiPhoneCall" className="size-4 lg:size-[1.5rem]" />
              {data.secondaryButton.text}
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--color-chalk-12)] pt-4 lg:mt-[3.6rem] lg:border-t-[0.0625rem] lg:pt-[2rem]">
          <div className="flex items-center gap-4 lg:gap-[2rem]">
            <p className="font-sans text-[0.85rem] font-semibold text-[var(--color-white)] lg:text-[1.15rem]">
              {String(index + 1).padStart(2, "0")} <span className="text-[var(--color-chalk-50)]">/ {String(count).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-1.5 lg:gap-[0.6rem]">
              {data.slides.map((item, slideIndex) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className={`h-[3px] rounded-full transition-[width,background-color] duration-300 lg:h-[0.3rem] ${slideIndex === index ? "w-10 bg-[var(--color-brand)] lg:w-[5rem]" : "w-5 bg-[var(--color-chalk-30)] hover:bg-[var(--color-chalk)] lg:w-[2.4rem]"}`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2 lg:gap-[0.8rem]">
            {[
              { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
              { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
            ].map((control) => (
              <button
                key={control.icon}
                type="button"
                onClick={() => go(control.step)}
                aria-label={control.label}
                className="grid size-11 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-ink)] lg:size-[4.4rem] lg:border-[0.0625rem]"
              >
                <Icon name={control.icon} className="size-4 lg:size-[1.6rem]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
