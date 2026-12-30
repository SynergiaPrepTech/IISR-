"use client";
import { note, quietLink, underline } from "@/components/shared/styles";
const filter = `${quietLink} ${underline} relative flex min-h-[52px] min-w-11 items-center gap-[7px] font-semibold after:-bottom-px after:h-[3px] after:bg-institute-primary aria-pressed:font-[750] aria-pressed:after:scale-x-100 max-phone:min-h-11`;

export function GalleryFilters({
  options,
  selected,
  onSelect,
}: {
  options: { name: string; count: number }[];
  selected: string;
  onSelect: (name: string) => void;
}) {
  return (
    <div
      className="gallery-filters border-rule max-phone:gap-x-6 max-phone:gap-y-0 mb-7 flex flex-wrap gap-x-8 gap-y-1 border-b"
      role="group"
      aria-label="Filter photographs by subject"
    >
      {options.map(({ name, count }) => (
        <button
          key={name}
          className={filter}
          aria-pressed={name === selected}
          onClick={() => onSelect(name)}
        >
          <span>{name}</span> <small className={`${note} tabular-nums`}>{count}</small>
        </button>
      ))}
    </div>
  );
}
