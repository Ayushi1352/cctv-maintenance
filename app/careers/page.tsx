import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Features } from "@/components/sections/Features";
import { Openings } from "@/components/sections/Openings";
import { CareerForm } from "@/components/sections/CareerForm";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.careersBreadcrumb?.seo };

export default function CareersPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.careersBreadcrumb} globalUI={commonData.globalUI} />
      <Features data={sectionData.Features?.variants?.CctvFeatures3} />
      <Openings data={sectionData.Openings?.variants?.CctvOpenings1} />
      <CareerForm data={sectionData.CareerForm?.variants?.CctvCareerForm1} />
    </main>
  );
}
