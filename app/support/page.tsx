import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SupportChannels } from "@/components/sections/SupportChannels";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.supportBreadcrumb?.seo };

export default function SupportPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.supportBreadcrumb} globalUI={commonData.globalUI} />
      <SupportChannels data={sectionData.SupportChannels?.variants?.CctvSupportChannels1} />
    </main>
  );
}
