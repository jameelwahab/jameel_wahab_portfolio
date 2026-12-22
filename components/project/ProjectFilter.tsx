"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface FilterItem {
  key: string;
  categories: string[];
  featured: boolean;
  /** Card, rendered on the server. */
  node: ReactNode;
}

interface ProjectFilterProps {
  filters: ReadonlyArray<{ id: string; label: string }>;
  items: FilterItem[];
  label: string;
  /** Screen-reader announcement after filtering; "{count}" is replaced. */
  resultsLabel: string;
}

/**
 * Category filter buttons plus the filtered list. Cards are server-rendered
 * and passed in as nodes, so only this toggle logic ships to the client.
 * The first filter id is treated as "show everything".
 */
export default function ProjectFilter({ filters, items, label, resultsLabel }: ProjectFilterProps) {
  const allId = filters[0]?.id;
  const [active, setActive] = useState(allId);

  const matches = (item: FilterItem, id: string | undefined) =>
    id === allId || (id !== undefined && item.categories.includes(id));

  const visible = items.filter((item) => matches(item, active));
  const featured = visible.filter((item) => item.featured);
  const rest = visible.filter((item) => !item.featured);

  return (
    <>
      <div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter) => {
          const count = items.filter((item) => matches(item, filter.id)).length;
          const isActive = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              disabled={count === 0}
              onClick={() => setActive(filter.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 font-mono text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                isActive
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-border text-muted enabled:hover:border-muted enabled:hover:text-foreground",
              )}
            >
              {filter.label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {resultsLabel.replace("{count}", String(visible.length))}
      </p>

      {featured.length > 0 && (
        <ul className="space-y-6">
          {featured.map((item) => (
            <li key={item.key}>{item.node}</li>
          ))}
        </ul>
      )}

      {rest.length > 0 && (
        <ul
          className={cn(
            "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
            featured.length > 0 && "mt-6",
          )}
        >
          {rest.map((item) => (
            <li key={item.key}>{item.node}</li>
          ))}
        </ul>
      )}
    </>
  );
}
