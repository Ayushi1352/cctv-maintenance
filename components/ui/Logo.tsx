import type { CompanyData } from "@/types/templates.types";
import Image from "next/image";

type Props = {
  company: CompanyData;
  className?: string;
  /** "light" for the white-letter logo on graphite, "dark" for the dark one on white */
  tone?: "light" | "dark";
};

/**
 * The Sentrova logo image (templates.json → company.logo / company.logoLight): a shield with a camera lens and a red
 * recording dot, beside "Sentrova" and the small spaced words SECURITY CARE. `tone` picks the version: "dark" (graphite
 * words) for white backgrounds, "light" (white words, amber shield) for the graphite header, footer and phone menu. It is
 * sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, className, tone = "light" }: Props) => (
  <Image
    src={tone === "dark" ? company.logo : company.logoLight}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.6em] w-auto ${className}`}
  />
);
