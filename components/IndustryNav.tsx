"use client";

import { INDUSTRIES, type IndustryId } from "@/lib/categories";

interface Props {
  active: IndustryId;
  onChange: (id: IndustryId) => void;
  counts: Partial<Record<IndustryId, number>>;
}

export default function IndustryNav({ active, onChange, counts }: Props) {
  return (
    <nav className="flex flex-wrap gap-1.5 border-b border-zinc-200 pb-3 mb-3">
      {INDUSTRIES.map((ind) => {
        const isActive = ind.id === active;
        const count = counts[ind.id] ?? 0;
        return (
          <button
            key={ind.id}
            onClick={() => onChange(ind.id)}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
              isActive
                ? "bg-zinc-900 text-white shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
            }`}
          >
            {ind.label}
            {count > 0 && (
              <span
                className={`ml-1.5 text-xs ${
                  isActive ? "text-zinc-400" : "text-zinc-400"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
