import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Plans } from "@/components/sections/Plans";
import { Warranty } from "@/components/sections/Warranty";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.plansBreadcrumb?.seo };

export default function PlansPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.plansBreadcrumb} globalUI={commonData.globalUI} />
      <Plans data={sectionData.Plans?.variants?.CctvPlans1} tone="main" />
      <Warranty data={sectionData.Warranty?.variants?.CctvWarranty1} />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
