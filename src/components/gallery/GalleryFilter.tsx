"use client";

export interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface GalleryFilterProps {
  options: FilterOption[];
  active: string;
  onChange: (id: string) => void;
}

export function GalleryFilter({ options, active, onChange }: GalleryFilterProps) {
  return (
    <div role="group" aria-label="Filter images" className="flex flex-wrap gap-2 rounded-2xl bg-sage p-1.5">
      {options.map((option) => {
        const selected = option.id === active;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.id)}
            className={`flex min-h-11 items-center gap-2 rounded-xl px-5 text-base font-semibold transition-[background-color,color,box-shadow] duration-300 ${
              selected ? "bg-forest text-cream shadow-[0_10px_24px_-12px_rgba(24,59,42,0.8)]" : "text-forest hover:bg-white"
            }`}
          >
            {option.label}
            <span className={`rounded-full px-2 py-0.5 text-xs ${selected ? "bg-green text-cream" : "bg-white text-muted"}`}>{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}
