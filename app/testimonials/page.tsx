import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Reviews } from "@/components/sections/Reviews";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.testimonialsBreadcrumb?.seo };

export default function TestimonialsPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.testimonialsBreadcrumb} globalUI={commonData.globalUI} />
      <Reviews data={sectionData.Reviews?.variants?.CctvReviews1} />
    </main>
  );
}
