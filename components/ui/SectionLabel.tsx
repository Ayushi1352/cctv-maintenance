import type { SectionLabelProps } from "@/types/templates.types";

/**
 * The small label over a section title: an amber recording dot in a ring, then the words in spaced capitals
 * (deep amber on white, light amber on graphite).
 */
export const SectionLabel = ({ label, light = false, center = false }: SectionLabelProps) => (
  <p
    className={`flex max-w-full items-center gap-2.5 font-sans text-[0.75rem] font-bold uppercase leading-tight tracking-[0.16em] lg:gap-[1rem] lg:text-[1rem] ${center ? "justify-center" : ""} ${
      light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand-deep)]"
    }`}
  >
    <span aria-hidden="true" className={`grid size-3.5 shrink-0 place-items-center rounded-full border lg:size-[1.4rem] lg:border-[0.0625rem] ${light ? "border-[var(--color-brand-30)]" : "border-[var(--color-brand)]"}`}>
      <span className="size-1.5 rounded-full bg-[var(--color-brand)] lg:size-[0.55rem]" />
    </span>
    <span className="min-w-0">{label}</span>
  </p>
);
