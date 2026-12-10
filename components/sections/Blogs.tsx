import type { BlogsData, SectionTone } from "@/types/templates.types";
import Link from "next/link";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BlogsData;
  tone?: SectionTone;
};

/**
 * The latest posts: the heading on the left and the outlined "All articles" button on the right (under it on phones),
 * then three post cards in a row from 1024px up (two on tablets, one on phones; the third hides on tablets so the row
 * stays even).
 */
export const Blogs = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          {data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} w-fit shrink-0 max-lg:hidden`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.slice(0, 3).map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 100} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
              <BlogCard item={item} readMoreText={data.readMoreText} />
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
      </div>
    </section>
  );
};
