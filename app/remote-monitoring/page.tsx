import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Features } from "@/components/sections/Features";
import { Monitoring } from "@/components/sections/Monitoring";
import { Plans } from "@/components/sections/Plans";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.monitoringBreadcrumb?.seo };

export default function MonitoringPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.monitoringBreadcrumb} globalUI={commonData.globalUI} />
      <Features data={sectionData.Features?.variants?.CctvFeatures4} />
      <Monitoring data={sectionData.Monitoring?.variants?.CctvMonitoring1} />
      <Plans data={sectionData.Plans?.variants?.CctvPlans1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
