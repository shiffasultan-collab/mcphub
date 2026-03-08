"use client";
import { categories } from "@/data/servers";

interface Props {
  active: string;
  onChange: (cat: string) => void;
  counts: Record<string, number>;
}

export function CategoryFilter({ active, onChange, counts }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            active === cat.id
              ? "bg-purple-600 text-white shadow-sm"
              : "bg-white text-gray-600 border border-gray-200 hover:border-purple-300 hover:text-purple-600"
          }`}
        >
          {cat.label}
          {counts[cat.id] != null && (
            <span className={`ml-1.5 text-xs ${active === cat.id ? "text-purple-200" : "text-gray-400"}`}>
              {counts[cat.id]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
