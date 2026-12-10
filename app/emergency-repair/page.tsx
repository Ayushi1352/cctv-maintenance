import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Features } from "@/components/sections/Features";
import { Emergency } from "@/components/sections/Emergency";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.emergencyBreadcrumb?.seo };

export default function EmergencyPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.emergencyBreadcrumb} globalUI={commonData.globalUI} />
      <Features data={sectionData.Features?.variants?.CctvFeatures5} />
      <Emergency data={sectionData.Emergency?.variants?.CctvEmergency1} />
      <Faq data={sectionData.Faq?.variants?.CctvFaq1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
