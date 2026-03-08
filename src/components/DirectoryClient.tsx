"use client";
import { useState, useMemo } from "react";
import type { MCPServer } from "@/types/server";
import { ServerCard } from "./ServerCard";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";

interface Props {
  servers: MCPServer[];
}

export function DirectoryClient({ servers }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [onlyVerified, setOnlyVerified] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: servers.length };
    servers.forEach((s) => {
      c[s.category] = (c[s.category] ?? 0) + 1;
    });
    return c;
  }, [servers]);

  const filtered = useMemo(() => {
    return servers.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (onlyVerified && !s.verified) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tags.some((t) => t.includes(q)) ||
          s.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [servers, category, onlyVerified, query]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="flex-1 w-full">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer whitespace-nowrap">
          <input
            type="checkbox"
            checked={onlyVerified}
            onChange={(e) => setOnlyVerified(e.target.checked)}
            className="rounded accent-purple-600"
          />
          Verified only
        </label>
      </div>

      <CategoryFilter active={category} onChange={setCategory} counts={counts} />

      <p className="text-sm text-gray-500">
        {filtered.length} server{filtered.length !== 1 ? "s" : ""}
        {query && <span> matching &ldquo;{query}&rdquo;</span>}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🔌</p>
          <p>No servers found. Try a different search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => (
            <ServerCard key={s.id} server={s} />
          ))}
        </div>
      )}
    </div>
  );
}
