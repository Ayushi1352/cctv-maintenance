"use client";

import type { CareerFormData } from "@/types/templates.types";
import Image from "next/image";
import { useId } from "react";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { container, gridOverlay, radius, scrollMargin, sectionSpace } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: CareerFormData;
};

/**
 * The job application, on graphite with the monitor grid. From 1024px up the heading, the team photo
 * and the hiring steps on the left; on the right the form on a graphite card with frosted fields: name, e-mail,
 * phone, the role, experience, a link to the CV (optional) and a note, then the amber button. A dummy form.
 */
export const CareerForm = ({ data }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;
  const f = data.fields;

  return (
    <section id={data.id} className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${scrollMargin} ${sectionSpace}`}>
      <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay} [mask-image:linear-gradient(90deg,black,transparent_60%)]`} />
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <div data-reveal className={`relative mt-7 aspect-[16/10] overflow-hidden lg:mt-[3.6rem] ${radius}`}>
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-3 lg:mt-[3rem] lg:gap-[1.6rem]">
            {data.steps.map((step, index) => (
              <li key={step.id} data-reveal data-reveal-delay={index * 90} className="flex items-center gap-3 sm:flex-col sm:items-start lg:gap-[1rem]">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--color-brand)] font-display text-[0.85rem] font-bold text-[var(--color-brand)] lg:size-[4rem] lg:border-[0.0625rem] lg:text-[1.25rem]">{index + 1}</span>
                <span className="font-sans text-[0.88rem] font-semibold leading-snug text-[var(--color-chalk)] lg:text-[1.2rem]">{step.label}</span>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal className={`min-w-0 border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 sm:p-8 lg:border-[0.0625rem] lg:p-[4rem] ${radius}`}>
          <p className="flex items-center gap-2.5 font-display text-[1.15rem] font-semibold text-[var(--color-chalk)] lg:gap-[1rem] lg:text-[1.8rem]">
            <Icon name="PiPaperPlaneTiltFill" className="size-5 text-[var(--color-brand)] lg:size-[2.2rem]" />
            {data.form.title}
          </p>
          {form.showMessage && (
            <FormSuccess
              name={form.name}
              title={data.successTitle}
              message={data.success}
              leaving={form.status === "leaving"}
              visibleFor={form.visibleFor}
              onClose={form.dismiss}
              closeLabel={data.closeLabel}
              className="mt-5 lg:mt-[2.4rem]"
            />
          )}
          <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-x-[2rem] lg:gap-y-[1.8rem]">
            <FormField dark id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
            <FormField dark id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
            <FormField dark id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
            <FormField dark id={`${id}-role`} name="role" field={f.role} options={data.roleOptions} />
            <FormField dark id={`${id}-experience`} name="experience" field={f.experience} options={data.experienceOptions} />
            <FormField dark id={`${id}-link`} name="link" field={f.link} type="url" optional />
            <FormField dark id={`${id}-message`} name="message" field={f.message} rows={3} optional className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <SubmitButton sending={form.sending} text={data.button} sendingText={data.sending} className="w-full sm:w-auto" />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
