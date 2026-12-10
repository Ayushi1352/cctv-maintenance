import Image from "next/image";
import Link from "next/link";
import type { BlogBlock, BlogDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { titleSize } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, radius, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: BlogDetailData;
};

/** One part of the article: a heading, a paragraph, a pull quote or a checklist */
const Block = ({ block }: { block: BlogBlock }) => {
  if (block.type === "heading") return <h2 className="mt-9 font-display text-[1.35rem] font-semibold text-[var(--color-ink)] lg:mt-[4rem] lg:text-[2rem]">{block.text}</h2>;
  if (block.type === "quote")
    return (
      <blockquote className={`relative my-8 overflow-hidden bg-[var(--color-ink)] px-5 py-6 font-display text-[1.08rem] font-medium leading-[1.6] text-[var(--color-chalk)] lg:my-[4rem] lg:px-[4rem] lg:py-[3.6rem] lg:text-[1.7rem] lg:leading-[1.5] ${radius}`}>
        <Icon name="PiQuotesFill" className="mb-3 size-7 text-[var(--color-brand)] lg:mb-[1.6rem] lg:size-[3.2rem]" />
        {block.text}
      </blockquote>
    );
  if (block.type === "list")
    return (
      <ul className="mt-5 space-y-3 lg:mt-[2.4rem] lg:space-y-[1.4rem]">
        {block.items?.map((item) => (
          <li key={item} className="flex items-start gap-3 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-text)] lg:gap-[1.2rem] lg:text-[1.35rem] lg:leading-[2.2rem]">
            <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-ok)] lg:mt-[0.2rem] lg:size-[2rem]" />
            {item}
          </li>
        ))}
      </ul>
    );
  return <p className="mt-4 font-sans text-[0.98rem] leading-[1.85] text-[var(--color-text-soft)] lg:mt-[2rem] lg:text-[1.35rem] lg:leading-[2.4rem]">{block.text}</p>;
};

/**
 * One blog post, on white. From 1024px up the article on the left and a sticky sidebar on the right.
 * The article: the meta line (category on an amber tag, date, reading time), the title, the wide photo, the blocks
 * (headings, paragraphs, a graphite pull quote, green-ticked checklists), the tags, then the author (round photo, name
 * and role) and the round share links.
 * The sidebar: the categories with their counts, three recent posts with thumbnails and a graphite help
 * card with an amber button. Phones and tablets: the article, then the sidebar.
 */
export const BlogDetail = ({ data }: Props) => {
  if (!data) return null;
  const side = data.sidebar;
  const sideCard = `${cardClass} p-5 sm:p-6 lg:p-[3rem]`;
  const sideTitle = "font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]";

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_44rem] lg:gap-[6rem]`}>
        <article className="min-w-0">
          <div data-reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:gap-x-[2rem] lg:text-[1.15rem]">
            <span className="rounded-full bg-[var(--color-brand)] px-3 py-1 font-bold text-[var(--color-ink)] lg:px-[1.2rem] lg:py-[0.45rem]">{data.category}</span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiCalendarBlank" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.5rem]" />
              {data.date}
            </span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiClock" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.5rem]" />
              {data.readTime}
            </span>
          </div>
          <h2 data-reveal className={`mt-4 font-display font-semibold tracking-[-0.02em] text-[var(--color-ink)] lg:mt-[2rem] ${titleSize}`}>
            {data.title}
          </h2>
          <div data-reveal className={`relative mt-6 aspect-[3/2] overflow-hidden lg:mt-[3.6rem] ${radius}`}>
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div className="mt-4 lg:mt-[2rem]">
            {data.blocks.map((block) => (
              <Block key={block.id} block={block} />
            ))}
          </div>

          <ul aria-label={data.tagsLabel} className="mt-8 flex flex-wrap gap-2 lg:mt-[4rem] lg:gap-[0.8rem]">
            {data.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-[var(--color-border-strong)] px-3 py-1 font-sans text-[0.8rem] font-semibold text-[var(--color-text-soft)] lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[0.45rem] lg:text-[1.05rem]">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-5 border-y border-[var(--color-border)] py-6 sm:flex-row sm:items-center sm:justify-between lg:mt-[3rem] lg:border-y-[0.0625rem] lg:py-[2.8rem]">
            <div className="flex min-w-0 items-center gap-3 lg:gap-[1.6rem]">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full lg:size-[5.6rem]">
                <Image src={data.author.image} alt={data.author.imageAlt} fill sizes="(min-width: 1024px) 6vw, 48px" className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.45rem]">{data.author.name}</span>
                <span className="mt-0.5 block font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:mt-[0.3rem] lg:text-[1.1rem]">{data.author.role}</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:gap-[0.8rem]">
              <span className="mr-1 font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:mr-[0.4rem] lg:text-[1.2rem]">{data.shareLabel}</span>
              {data.shareLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  aria-label={link.label}
                  {...external(link.url)}
                  className="grid size-9 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-brand)] lg:size-[4rem] lg:border-[0.0625rem]"
                >
                  <Icon name={link.icon} className="size-4 lg:size-[1.6rem]" />
                </a>
              ))}
            </div>
          </div>
        </article>

        <aside className="min-w-0">
          <div className="space-y-5 lg:sticky lg:top-[12rem] lg:space-y-[2.4rem]">
            <div className={sideCard}>
              <p className={sideTitle}>{side.categoriesTitle}</p>
              <ul className="mt-3 lg:mt-[1.4rem]">
                {side.categories.map((category) => (
                  <li key={category.id} className="border-b border-[var(--color-border)] last:border-b-0 lg:border-b-[0.0625rem]">
                    <Link href={category.url} className="group flex items-center justify-between gap-3 py-3 font-sans text-[0.92rem] text-[var(--color-text)] transition-colors hover:text-[var(--color-brand-deep)] lg:py-[1.4rem] lg:text-[1.2rem]">
                      <span className="flex min-w-0 items-center gap-2 lg:gap-[0.8rem]">
                        <Icon name="PiCaretRightBold" className="size-3 shrink-0 text-[var(--color-brand-deep)] transition-transform group-hover:translate-x-0.5 lg:size-[1.1rem]" />
                        {category.label}
                      </span>
                      <span className="rounded-full bg-[var(--color-bg-tint)] px-2 py-0.5 text-[0.75rem] font-semibold lg:px-[0.9rem] lg:py-[0.2rem] lg:text-[1rem]">{category.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={sideCard}>
              <p className={sideTitle}>{side.recentTitle}</p>
              <ul className="mt-4 space-y-4 lg:mt-[2rem] lg:space-y-[2rem]">
                {side.recent.map((post) => (
                  <li key={post.id}>
                    <Link href={post.url} className="group flex items-center gap-3 lg:gap-[1.4rem]">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-md lg:size-[5.6rem] lg:rounded-[0.6rem]">
                        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 6vw, 64px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[0.75rem] text-[var(--color-text-muted)] lg:text-[1rem]">{post.date}</span>
                        <span className="mt-0.5 line-clamp-2 block font-display text-[0.92rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand-deep)] lg:mt-[0.4rem] lg:text-[1.25rem] lg:leading-[1.8rem]">
                          {post.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`bg-[var(--color-ink)] p-6 lg:p-[3rem] ${radius}`}>
              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-ink)] lg:size-[4.8rem]">
                <Icon name={side.help.icon} className="size-6 lg:size-[2.4rem]" />
              </span>
              <p className="mt-4 font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:mt-[2rem] lg:text-[1.6rem]">{side.help.title}</p>
              <p className="mt-2 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.15rem] lg:leading-[1.9rem]">{side.help.text}</p>
              <Link href={side.help.buttonUrl} className={`${buttonClass} ${buttonSize} mt-5 w-full lg:mt-[2.4rem]`}>
                {side.help.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
