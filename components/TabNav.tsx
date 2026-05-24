"use client";

import { CATEGORIES, type CategoryId } from "@/lib/categories";

interface Props {
  active: CategoryId;
  onChange: (id: CategoryId) => void;
  counts: Partial<Record<CategoryId, number>>;
}

export default function TabNav({ active, onChange, counts }: Props) {
  return (
    <nav className="flex flex-wrap gap-1.5">
      {CATEGORIES.map((cat) => {
        const isActive = cat.id === active;
        const count = counts[cat.id] ?? 0;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              isActive
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {cat.label}
            {count > 0 && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  isActive ? "bg-blue-500 text-white" : "bg-zinc-300 text-zinc-600"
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
