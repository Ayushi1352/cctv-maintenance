import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.termsBreadcrumb?.seo };

export default function TermsPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.termsBreadcrumb} globalUI={commonData.globalUI} />
      <LegalContent data={sectionData.LegalContent?.variants?.CctvTerms1} />
    </main>
  );
}
