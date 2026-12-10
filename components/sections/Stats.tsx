"use client";

import type { StatsData } from "@/types/templates.types";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { container, sectionSpace } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: StatsData;
};

/** A figure that counts up from zero the first time it scrolls into view (the server and reduced motion show the final figure) */
const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1600);
        setShown(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    // the figure starts from zero only once it is certain to be animated
    frame = requestAnimationFrame(() => setShown(0));
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{formatNumber(shown)}</span>;
};

/**
 * A band of figures over the server racks photo under an even graphite shade: four cells side by side from 1024px up
 * (two by two on phones and tablets), split by faint lines. Each cell: the figure in large white numbers (its suffix in
 * amber) counting up the first time it scrolls into view, an amber rule, the label and one line under it.
 */
export const Stats = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <Image src={data.image} alt={data.imageAlt} fill sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--color-shade)]" />
      <div className={container}>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              data-reveal-delay={index * 100}
              className={`min-w-0 border-[var(--color-chalk-12)] px-3 sm:px-6 lg:px-[3.6rem] ${index < 2 ? "pb-7 lg:pb-0" : "pt-7 lg:pt-0"} ${index % 2 ? "border-l" : ""} ${
                index > 1 ? "border-t lg:border-t-0" : ""
              } ${index ? "lg:border-l-[0.0625rem]" : "lg:pl-0"}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="whitespace-nowrap font-display text-[2.1rem] font-bold leading-none tracking-[-0.02em] text-[var(--color-white)] sm:text-[2.6rem] lg:text-[5.2rem]">
                <CountUp value={item.value} />
                <span className="text-[var(--color-brand)]">{item.suffix}</span>
              </dd>
              <dd aria-hidden="true" className="mt-3 h-[2px] w-8 bg-[var(--color-brand)] lg:mt-[1.8rem] lg:h-[0.2rem] lg:w-[4rem]" />
              <dd aria-hidden="true" className="mt-3 font-display text-[0.92rem] font-semibold leading-snug text-[var(--color-chalk)] lg:mt-[1.6rem] lg:text-[1.4rem]">
                {item.label}
              </dd>
              <dd className="mt-1 font-sans text-[0.8rem] leading-snug text-[var(--color-chalk-50)] lg:mt-[0.5rem] lg:text-[1.08rem] lg:leading-[1.7rem]">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
