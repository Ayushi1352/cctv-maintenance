import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Stats } from "@/components/sections/Stats";
import { Features } from "@/components/sections/Features";
import { Certifications } from "@/components/sections/Certifications";
import { Timeline } from "@/components/sections/Timeline";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.aboutBreadcrumb?.seo };

export default function AboutPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.aboutBreadcrumb} globalUI={commonData.globalUI} />
      <AboutUs data={sectionData.AboutUs?.variants?.CctvAboutUs1} showButton={false} />
      <Stats data={sectionData.Stats?.variants?.CctvStats1} />
      <Features data={sectionData.Features?.variants?.CctvFeatures1} tone="tint" columns={4} />
      <Certifications data={sectionData.Certifications?.variants?.CctvCertifications1} />
      <Timeline data={sectionData.Timeline?.variants?.CctvTimeline1} tone="tint" />
      <Team data={sectionData.Team?.variants?.CctvTeam1} limit={4} />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
