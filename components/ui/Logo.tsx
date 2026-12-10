import Image from "next/image";
import type { LogoProps } from "@/types/templates.types";

/**
 * The Sentrova logo image (templates.json → company.logo / company.logoLight): a shield with a camera lens and a red
 * recording dot, beside "Sentrova" and the small spaced words SECURITY CARE. `tone` picks the version: "dark" (graphite
 * words) for white backgrounds, "light" (white words, amber shield) for the graphite header, footer and phone menu. It is
 * sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, className, tone = "light" }: LogoProps) => (
  <Image
    src={tone === "dark" ? company.logo : company.logoLight}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.6em] w-auto ${className}`}
  />
);
