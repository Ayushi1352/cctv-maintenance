import type { ProjectsData, SectionTone } from "@/types/templates.types";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectsFilter } from "@/components/ui/ProjectsFilter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ProjectsData;
  tone?: SectionTone;
};

/** how many projects the home page and the project page's "more projects" row show */
const ROW_COUNT = 4;

/**
 * Projects. The heading on the left and the outlined "All projects" button on the right (under it on phones), then four
 * project cards in a row from 1024px up (two on tablets, one on phones).
 * The projects page passes filters: pills over the whole grid, page by page (see ProjectsFilter).
 */
export const Projects = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          {!data.filters && data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} w-fit shrink-0 max-lg:hidden`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>
        {data.filters ? (
          <ProjectsFilter items={data.items} filters={data.filters} filterLabel={data.filterLabel ?? data.label} detailsText={data.detailsText} pagination={data.pagination} />
        ) : (
          <>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[1.8rem]">
              {data.items.slice(0, ROW_COUNT).map((item, index) => (
                <li key={item.id} data-reveal data-reveal-delay={index * 90} className="min-w-0">
                  <ProjectCard item={item} detailsText={data.detailsText} />
                </li>
              ))}
            </ul>
            {data.buttonText && data.buttonUrl && (
              <div data-reveal className="mt-8 flex justify-center lg:hidden">
                <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize}`}>
                  {data.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4`} />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
