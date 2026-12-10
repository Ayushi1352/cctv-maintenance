import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Warranty } from "@/components/sections/Warranty";
import { Certifications } from "@/components/sections/Certifications";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.warrantyBreadcrumb?.seo };

export default function WarrantyPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.warrantyBreadcrumb} globalUI={commonData.globalUI} />
      <Warranty data={sectionData.Warranty?.variants?.CctvWarranty1} />
      <Certifications data={sectionData.Certifications?.variants?.CctvCertifications1} />
    </main>
  );
}
