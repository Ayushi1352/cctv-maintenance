import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every service: every card links to /services/service-details, the only slug.
export const metadata: Metadata = { ...(rawData as SentrovaTemplateData).common.serviceDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as SentrovaTemplateData).categories.CctvMaintenance.sections.Services?.variants?.CctvServices2?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;
  const servicesData = sectionData.Services?.variants?.CctvServices2;
  const services = servicesData?.items ?? [];

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={sectionData.ServiceOverview?.variants?.CctvServiceOverview1} service={services[0]} services={services} />
      <RelatedServices heading={sectionData.RelatedServices?.variants?.CctvRelatedServices1} ids={["dvr-nvr-servicing", "lens-cleaning", "network-poe"]} services={services} detailsText={servicesData?.detailsText ?? ""} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
