import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { VisitSteps } from "@/components/sections/VisitSteps";
import { Checklist } from "@/components/sections/Checklist";
import { Stats } from "@/components/sections/Stats";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.howItWorksBreadcrumb?.seo };

export default function HowItWorksPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.howItWorksBreadcrumb} globalUI={commonData.globalUI} />
      <Process data={sectionData.Process?.variants?.CctvProcess1} />
      <VisitSteps data={sectionData.VisitSteps?.variants?.CctvVisitSteps1} tone="tint" />
      <Checklist data={sectionData.Checklist?.variants?.CctvChecklist1} tone="main" />
      <Stats data={sectionData.Stats?.variants?.CctvStats1} />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
