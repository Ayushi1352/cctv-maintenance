import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Quote } from "@/components/sections/Quote";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.quoteBreadcrumb?.seo };

export default function QuotePage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.quoteBreadcrumb} globalUI={commonData.globalUI} />
      <Quote data={sectionData.Quote?.variants?.CctvQuote1} company={commonData.company} />
      <Process data={sectionData.Process?.variants?.CctvProcess1} />
      <Faq data={sectionData.Faq?.variants?.CctvFaq1} tone="tint" />
    </main>
  );
}
