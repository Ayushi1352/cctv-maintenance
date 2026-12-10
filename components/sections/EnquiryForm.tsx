"use client";

import type { EnquiryFormData } from "@/types/templates.types";
import { useId } from "react";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: EnquiryFormData;
};

/**
 * The contact form: name and e-mail side by side, phone and service side by side (one column on phones), a message box
 * and the amber "Send message" button. It is a dummy: it shows a sending state, clears itself and shows the thank-you
 * card above the fields, which closes itself after a few seconds.
 */
export const EnquiryForm = ({ data }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;
  const f = data.fields;

  return (
    <div>
      {form.showMessage && (
        <FormSuccess
          name={form.name}
          title={data.successTitle}
          message={data.success}
          leaving={form.status === "leaving"}
          visibleFor={form.visibleFor}
          onClose={form.dismiss}
          closeLabel={data.closeLabel}
          className="mb-5 lg:mb-[2.4rem]"
        />
      )}
      <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="grid gap-3.5 sm:grid-cols-2 lg:gap-x-[1.8rem] lg:gap-y-[1.4rem]">
        <FormField id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
        <FormField id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
        <FormField id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
        <FormField id={`${id}-service`} name="service" field={f.service} options={data.serviceOptions} />
        <FormField id={`${id}-message`} name="message" field={f.message} rows={3} className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <SubmitButton sending={form.sending} text={data.button} sendingText={data.sending} className="w-full sm:w-auto" />
        </div>
      </form>
    </div>
  );
};
