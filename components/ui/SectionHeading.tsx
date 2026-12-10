import type { ElementType } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  label: string;
  title: string;
  titleHighlight?: string;
  text?: string;
  align?: "left" | "center";
  /** "light" on graphite bands, "dark" (the default) on white and grey ones */
  tone?: "light" | "dark";
  as?: ElementType;
  className?: string;
};

/*
  Sizes from 1024px up are in rem on a 1920px canvas (see components/ui/classes.ts).
*/

/** Size of every section title: scaled on phones and tablets so headings stay within 2 lines, canvas size from 1024px up */
export const titleSize = "text-[length:clamp(1.2rem,5vw,1.95rem)] leading-[1.22] [text-wrap:balance] md:text-[2.1rem] lg:text-[3.3rem] lg:leading-[1.2]";

/** Size of the text under a title */
export const introSize = "text-[1rem] leading-[1.7] lg:text-[1.3rem] lg:leading-[2.2rem]";

/**
 * A section's label, its title (the highlighted words in amber on graphite, underlined in amber on white) and the text
 * under it, on the left or centred.
 */
export const SectionHeading = ({ label, title, titleHighlight, text, align = "left", tone = "dark", as: Tag = "h2", className = "" }: Props) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-[42rem] text-center lg:max-w-[76rem]" : "max-w-[42rem] lg:max-w-[72rem]"} ${className}`}>
      <SectionLabel label={label} light={light} center={center} />
      <Tag className={`mt-3 break-words font-display font-semibold tracking-[-0.02em] lg:mt-[1.4rem] ${titleSize} ${light ? "text-[var(--color-chalk)]" : "text-[var(--color-ink)]"}`}>
        {title}{" "}
        <span
          className={
            light
              ? "text-[var(--color-brand)]"
              : "bg-[linear-gradient(transparent_72%,var(--color-brand-30)_72%,var(--color-brand-30)_92%,transparent_92%)] [box-decoration-break:clone]"
          }
        >
          {titleHighlight}
        </span>
      </Tag>
      {text && (
        <p className={`mt-3 whitespace-pre-line font-sans lg:mt-[1.4rem] ${introSize} ${center ? "mx-auto max-w-[40rem] lg:max-w-[64rem]" : ""} ${light ? "text-[var(--color-chalk-70)]" : "text-[var(--color-text-soft)]"}`}>
          {text}
        </p>
      )}
    </div>
  );
};
