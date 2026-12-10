import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Industries } from "@/components/sections/Industries";
import { Projects } from "@/components/sections/Projects";
import { Testimonials } from "@/components/sections/Testimonials";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.industriesBreadcrumb?.seo };

export default function IndustriesPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.industriesBreadcrumb} globalUI={commonData.globalUI} />
      <Industries data={sectionData.Industries?.variants?.CctvIndustries1} />
      <Projects data={sectionData.Projects?.variants?.CctvProjects1} />
      <Testimonials data={sectionData.Testimonials?.variants?.CctvTestimonials1} />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
