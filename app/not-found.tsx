import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).categories.CctvMaintenance.sections.NotFound?.variants?.CctvNotFound1?.seo };

export default function NotFoundPage() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex flex-1 flex-col">
      <NotFound data={sectionData.NotFound?.variants?.CctvNotFound1} />
    </main>
  );
}
