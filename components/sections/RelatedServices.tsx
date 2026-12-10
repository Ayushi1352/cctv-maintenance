import type { RelatedServicesData, ServiceItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: RelatedServicesData;
  services?: ServiceItem[];
  detailsText: string;
  tone?: "main" | "tint";
};

/** Other services, picked by id: the heading centred, then three service cards in a row from 1024px up (two on tablets, one on phones) */
export const RelatedServices = ({ data, services = [], detailsText, tone = "main" }: Props) => {
  if (!data) return null;
  const items = data.serviceIds.map((id) => services.find((service) => service.id === id)).filter((item) => item !== undefined);

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-x-[2.4rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 100} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
              <ServiceCard item={item} detailsText={detailsText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
