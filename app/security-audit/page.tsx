import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Audit } from "@/components/sections/Audit";
import { Checklist } from "@/components/sections/Checklist";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.auditBreadcrumb?.seo };

export default function AuditPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.auditBreadcrumb} globalUI={commonData.globalUI} />
      <Audit data={sectionData.Audit?.variants?.CctvAudit1} />
      <Checklist data={sectionData.Checklist?.variants?.CctvChecklist1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
