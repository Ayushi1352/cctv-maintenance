import type { FieldData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fieldClass, fieldLabel } from "@/components/ui/classes";

type Props = {
  id: string;
  name: string;
  field: FieldData;
  type?: string;
  options?: string[];
  rows?: number;
  autoComplete?: string;
  className?: string;
};

/**
 * One labelled form field: a text box (any input type), a list of options (with a caret) or a message box. Every
 * field is required.
 */
export const FormField = ({ id, name, field, type = "text", options, rows, autoComplete, className = "" }: Props) => {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id} className={fieldLabel}>
        {field.label}
      </label>
      {options ? (
        <div className="relative">
          <select id={id} name={name} required defaultValue="" className={`${fieldClass} appearance-none pr-10 lg:pr-[4rem]`}>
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
        <textarea id={id} name={name} rows={rows} required placeholder={field.placeholder} className={`${fieldClass} resize-y`} />
      ) : (
        <input id={id} name={name} type={type} required autoComplete={autoComplete} placeholder={field.placeholder} className={fieldClass} />
      )}
    </div>
  );
};
