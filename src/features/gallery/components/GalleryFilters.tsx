"use client";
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
      className="gallery-filters"
      role="group"
      aria-label="Filter photographs by subject"
    >
      {options.map(({ name, count }) => (
        <button
          key={name}
          aria-pressed={name === selected}
          onClick={() => onSelect(name)}
        >
          <span>{name}</span> <small>{count}</small>
        </button>
      ))}
    </div>
  );
}
