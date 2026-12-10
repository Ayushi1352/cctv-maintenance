import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Areas } from "@/components/sections/Areas";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.areasBreadcrumb?.seo };

export default function AreasPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.areasBreadcrumb} globalUI={commonData.globalUI} />
      <Areas data={sectionData.Areas?.variants?.CctvAreas1} />
    </main>
  );
}
