import type { FieldData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { darkFieldClass, fieldClass, fieldLabel } from "@/components/ui/classes";

type Props = {
  id: string;
  name: string;
  field: FieldData;
  type?: string;
  options?: string[];
  rows?: number;
  autoComplete?: string;
  optional?: boolean;
  dark?: boolean;
  className?: string;
};

/**
 * One labelled form field: a text box (any input type), a list of options (with a caret) or a message box. `dark`
 * uses the frosted field for graphite cards. Every field is required unless `optional` is set.
 */
export const FormField = ({ id, name, field, type = "text", options, rows, autoComplete, optional = false, dark = false, className = "" }: Props) => {
  const inputClass = dark ? darkFieldClass : fieldClass;
  const labelClass = dark ? fieldLabel.replace("text-[var(--color-ink)]", "text-[var(--color-chalk)]") : fieldLabel;

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className={labelClass}>
        {field.label}
      </label>
      {options ? (
        <div className="relative">
          <select id={id} name={name} required={!optional} defaultValue="" className={`${inputClass} appearance-none pr-10 lg:pr-[4rem]`}>
            <option value="" disabled>
              {field.placeholder}
            </option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <Icon name="PiCaretDownBold" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)] lg:right-[1.6rem] lg:size-[1.4rem]" />
        </div>
      ) : rows ? (
        <textarea id={id} name={name} rows={rows} required={!optional} placeholder={field.placeholder} className={`${inputClass} resize-y`} />
      ) : (
        <input id={id} name={name} type={type} required={!optional} autoComplete={autoComplete} placeholder={field.placeholder} className={inputClass} />
      )}
    </div>
  );
};
