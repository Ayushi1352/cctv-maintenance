"use client";

import type { CompanyData, QuoteData } from "@/types/templates.types";
import { useId } from "react";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { container, radius, sectionSpace } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: QuoteData;
  company?: CompanyData;
};

/**
 * Quote request section, matching the Contact page layout: two equal half-width cards side by side from 1024px up.
 * On the left, a graphite card with its own heading, the quick steps and a direct phone link. On the right, a compact
 * white card with the heading and the simple quote request form.
 */
export const Quote = ({ data, company }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;
  const f = data.fields;
  const steps = data.steps;
  const phone = company?.contactItems.find((item) => item.id === "phone");

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch lg:gap-[2.8rem]">
          <aside data-reveal className={`flex h-full min-w-0 flex-col bg-[var(--color-ink)] p-5 text-[var(--color-chalk)] sm:p-6 lg:p-[2.4rem] ${radius}`}>
            <SectionHeading label={steps.label} title={steps.title} titleHighlight={steps.titleHighlight} text={steps.text} tone="light" />
            <ul className="mt-4 space-y-2.5 lg:mt-[1.8rem] lg:space-y-[1rem]">
              {steps.items.map((step) => (
                <li key={step.id} className="flex items-start gap-3 rounded-md border border-[var(--color-ink-line)] p-2.5 lg:gap-[1.2rem] lg:rounded-[0.7rem] lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[1.1rem]">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-ink)] lg:size-[3.2rem]">
                    <Icon name={step.icon} className="size-4 lg:size-[1.7rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.95rem] font-semibold lg:text-[1.25rem]">{step.title}</span>
                    <span className="mt-0.5 block font-sans text-[0.84rem] leading-[1.5] text-[var(--color-chalk-70)] lg:mt-[0.2rem] lg:text-[1.02rem] lg:leading-[1.55rem]">{step.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            {phone?.url && (
              <a href={phone.url} className="group mt-auto flex items-center gap-3 border-t border-[var(--color-ink-line)] pt-4 lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.6rem]">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--color-brand-30)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-ink)] lg:size-[3.8rem] lg:border-[0.0625rem]">
                  <Icon name="PiPhoneCall" className="size-4 lg:size-[1.7rem]" />
                </span>
                <span>
                  <span className="block font-sans text-[0.74rem] text-[var(--color-chalk-50)] lg:text-[0.92rem]">{steps.phoneText}</span>
                  <span className="block font-display text-[1rem] font-semibold transition-colors group-hover:text-[var(--color-brand)] lg:text-[1.35rem]">{phone.lines[0]}</span>
                </span>
              </a>
            )}
          </aside>

          <div data-reveal className={`flex h-full min-w-0 flex-col border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 shadow-[0_1.6rem_4rem_var(--color-shadow-soft)] sm:p-6 lg:border-[0.0625rem] lg:p-[2.4rem] ${radius}`}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            <div className="mt-4 lg:mt-[1.8rem]">
              {form.showMessage && (
                <FormSuccess
                  name={form.name}
                  title={data.successTitle}
                  message={data.success}
                  leaving={form.status === "leaving"}
                  visibleFor={form.visibleFor}
                  onClose={form.dismiss}
                  closeLabel={data.closeLabel}
                  className="mb-4 lg:mb-[1.6rem]"
                />
              )}
              <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="grid gap-3 sm:grid-cols-2 lg:gap-x-[1.6rem] lg:gap-y-[1.2rem] lg:[&_input]:py-[1rem] lg:[&_select]:py-[1rem] lg:[&_label]:mb-[0.6rem]">
                <FormField id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
                <FormField id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
                <FormField id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
                <FormField
                  id={`${id}-property`}
                  name="property"
                  field={f.property}
                  options={data.propertyOptions}
                />
                <FormField
                  id={`${id}-service`}
                  name="service"
                  field={f.service}
                  options={data.serviceOptions}
                />
                <FormField
                  id={`${id}-cameras`}
                  name="cameras"
                  type="number"
                  field={f.cameras}
                />
                <div className="pt-1 sm:col-span-2 lg:pt-[0.6rem]">
                  <SubmitButton sending={form.sending} text={data.button} sendingText={data.sending} className="w-full sm:w-auto" />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
