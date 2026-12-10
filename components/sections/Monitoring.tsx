import type { MonitoringData } from "@/types/templates.types";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, gridOverlay, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: MonitoringData;
};

/**
 * Remote monitoring, on graphite with the monitor grid. From 1024px up the heading, the checklist and the amber button
 * on the left; on the right a mock video wall: four camera tiles two by two (each photo under a faint shade with a
 * scan line running down it, the camera's name and a green or red status dot), then a strip of the latest alerts with
 * their times. Phones and tablets: the words, then the wall.
 */
export const Monitoring = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-[7rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <ul data-reveal className="mt-7 space-y-3 lg:mt-[3.6rem] lg:space-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-sans text-[0.95rem] leading-snug text-[var(--color-chalk)] lg:gap-[1.2rem] lg:text-[1.25rem] lg:leading-[1.9rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-brand)] lg:size-[2rem]" />
                {point}
              </li>
            ))}
          </ul>
          <Link data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 lg:mt-[4rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
        </div>

        <div data-reveal className={`min-w-0 border border-[var(--color-ink-line)] bg-[var(--color-ink-deep)] p-2 sm:p-3 lg:border-[0.0625rem] lg:p-[1.4rem] ${radius}`}>
          <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-[1.2rem]">
            {data.feeds.map((feed) => (
              <li key={feed.id} className="relative aspect-video min-w-0 overflow-hidden rounded-md lg:rounded-[0.6rem]">
                <Image src={feed.image} alt={feed.imageAlt} fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover saturate-[0.6]" />
                <span aria-hidden="true" className="absolute inset-0 bg-[var(--color-shade-soft)]" />
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-[var(--color-chalk-12)] to-transparent motion-reduce:hidden" />
                <span className="absolute inset-x-1.5 top-1.5 flex items-center justify-between gap-2 font-sans text-[0.6rem] font-bold uppercase tracking-[0.08em] text-[var(--color-chalk)] sm:text-[0.68rem] lg:inset-x-[1.2rem] lg:top-[1rem] lg:text-[0.92rem]">
                  <span className="min-w-0 truncate">{feed.name}</span>
                  <span className={`flex shrink-0 items-center gap-1 lg:gap-[0.4rem] ${feed.online ? "text-[var(--color-ok-light)]" : "text-[var(--color-rec)]"}`}>
                    <span aria-hidden="true" className={`size-1.5 rounded-full lg:size-[0.6rem] ${feed.online ? "animate-rec bg-[var(--color-ok-light)]" : "bg-[var(--color-rec)]"}`} />
                    {feed.online ? data.onlineLabel : data.offlineLabel}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 rounded-md bg-[var(--color-ink-card)] p-3 sm:mt-3 lg:mt-[1.2rem] lg:rounded-[0.6rem] lg:p-[2rem]">
            <p className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--color-chalk-50)] lg:text-[0.95rem]">{data.alertsTitle}</p>
            <ul className="mt-2 space-y-1.5 lg:mt-[1.2rem] lg:space-y-[0.8rem]">
              {data.alerts.map((alert) => (
                <li key={alert.id} className="flex items-center gap-2.5 font-sans text-[0.78rem] text-[var(--color-chalk-70)] lg:gap-[1rem] lg:text-[1.1rem]">
                  <Icon name={alert.icon} className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.6rem]" />
                  <span className="min-w-0 flex-1 truncate">{alert.text}</span>
                  <span className="shrink-0 font-semibold text-[var(--color-chalk-50)]">{alert.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
