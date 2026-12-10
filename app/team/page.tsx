import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Team } from "@/components/sections/Team";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.teamBreadcrumb?.seo };

export default function TeamPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.teamBreadcrumb} globalUI={commonData.globalUI} />
      <Team data={sectionData.Team?.variants?.CctvTeam1} tone="tint" />
    </main>
  );
}
