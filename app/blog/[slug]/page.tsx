import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";

// One common detail page for every post: every card links to /blog/blog-details, the only slug.
export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.blogDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as SentrovaTemplateData).categories.CctvMaintenance.sections.BlogGrid?.variants?.CctvBlogGrid1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogDetailsPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogDetailBreadcrumb} globalUI={commonData.globalUI} />
      <BlogDetail data={sectionData.BlogDetail?.variants?.CctvBlogDetail1} />
      <Blogs data={sectionData.Blogs?.variants?.CctvBlogs2} tone="tint" />
    </main>
  );
}
