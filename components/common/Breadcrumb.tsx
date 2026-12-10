import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { container, gridOverlay } from "@/components/ui/classes";

type Props = {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
};

/**
 * The banner at the top of every inner page, like a frame from a camera: the cameras photo across the full width under
 * a light graphite shade (darker on the left for the title, clear on the right), and the faint monitor grid. On the left the page title
 * in large white letters and, under it, the path ("Home → About Us") with the
 * current page in amber.
 */
export const Breadcrumb = ({ data, globalUI }: Props) => {
  if (!data) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)]">
      <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="100vw" className="-z-30 object-cover grayscale" />
      <span aria-hidden="true" className="absolute inset-0 -z-20 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-shade-mid)_0%,var(--color-shade-soft)_55%,var(--color-shade-clear)_100%)]" />
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
      <div className={`${container} relative flex min-h-[16rem] flex-col justify-end pb-10 pt-28 sm:min-h-[18rem] lg:min-h-[40rem] lg:pb-[6rem] lg:pt-[17rem]`}>
        <h1
          data-reveal
          className="max-w-[44rem] break-words font-display text-[length:clamp(1.65rem,7.2vw,2.65rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[var(--color-white)] [text-wrap:balance] md:text-[2.85rem] lg:max-w-[90rem] lg:text-[5.6rem] lg:leading-[1.1]"
        >
          {data.title}
        </h1>
        <nav data-reveal aria-label={globalUI.breadcrumbLabel} className="mt-4 lg:mt-[2.4rem]">
          <ol className="flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[0.85rem] font-semibold sm:gap-x-3 sm:text-[0.92rem] lg:gap-x-[1.2rem] lg:text-[1.25rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex items-center gap-2 sm:gap-3 lg:gap-[1.2rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-chalk-50)] sm:size-3.5 lg:size-[1.3rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-chalk-70)] transition-colors hover:text-[var(--color-white)]">
                    {path.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[var(--color-brand)]">
                    {path.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
};
