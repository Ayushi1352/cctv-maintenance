"use client";

import type { NewsletterData } from "@/types/templates.types";
import { useId } from "react";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { container, darkFieldClass, gridOverlay, radius, sectionSpace } from "@/components/ui/classes";

import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: NewsletterData;
};

/**
 * The newsletter, a graphite card on white with the monitor grid: from 1024px up the heading on the left and on the
 * right the e-mail field with the amber button beside it and a small privacy line under them. Phones: one column, the
 * button under the field. A dummy form.
 */
export const Newsletter = ({ data }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className={`relative isolate grid gap-6 overflow-hidden bg-[var(--color-ink)] p-5 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-[6rem] lg:p-[6rem] ${radius}`}>
          <span aria-hidden="true" className={`absolute inset-0 -z-10 ${gridOverlay}`} />
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0" />
          <div className="min-w-0">
            {form.showMessage && (
              <FormSuccess
                name={form.name}
                title={data.successTitle}
                message={data.success}
                leaving={form.status === "leaving"}
                visibleFor={form.visibleFor}
                onClose={form.dismiss}
                closeLabel={data.closeLabel}
                className="mb-4 lg:mb-[2rem]"
              />
            )}
            <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="flex flex-col gap-3 sm:flex-row lg:gap-[1.2rem]">
              <label htmlFor={`${id}-email`} className="sr-only">
                {data.emailLabel}
              </label>
              <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder={data.placeholder} className={`${darkFieldClass} sm:flex-1`} />
              <SubmitButton sending={form.sending} text={data.buttonText} sendingText={data.sending} className="shrink-0" />
            </form>
            <p className="mt-3 flex items-center gap-2 font-sans text-[0.8rem] text-[var(--color-chalk-50)] lg:mt-[1.4rem] lg:gap-[0.7rem] lg:text-[1.05rem]">
              <Icon name="PiLockSimple" className="size-4 shrink-0 lg:size-[1.4rem]" />
              {data.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
