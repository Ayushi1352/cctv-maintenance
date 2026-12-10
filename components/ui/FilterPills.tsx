import type { FilterPillsProps } from "@/types/templates.types";
import { pillClass, pillRow } from "@/components/ui/classes";

/** The row of pills over a filtered grid: the chosen pill graphite, the others outlined; one sideways row on phones */
export const FilterPills = ({ filters, active, label, onChoose, className = "" }: FilterPillsProps) => (
  <div role="group" aria-label={label} className={`${pillRow} ${className}`}>
    {filters.map((filter) => (
      <button key={filter.id} type="button" aria-pressed={filter.id === active} onClick={() => onChoose(filter.id)} className={pillClass(filter.id === active)}>
        {filter.label}
      </button>
    ))}
  </div>
);
