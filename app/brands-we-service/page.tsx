import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Brands } from "@/components/sections/Brands";
import { Stats } from "@/components/sections/Stats";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.brandsBreadcrumb?.seo };

export default function BrandsPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.brandsBreadcrumb} globalUI={commonData.globalUI} />
      <Brands data={sectionData.Brands?.variants?.CctvBrands1} />
      <Stats data={sectionData.Stats?.variants?.CctvStats1} />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
