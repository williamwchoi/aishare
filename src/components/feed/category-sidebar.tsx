"use client";

import { cn } from "@/lib/utils";
import { categories } from "@/lib/categories";

interface CategorySidebarProps {
  active: string | null;
  onChange: (slug: string | null) => void;
}

export function CategorySidebar({ active, onChange }: CategorySidebarProps) {
  return (
    <div className="space-y-1">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">
        Categories
      </h3>
      <button
        onClick={() => onChange(null)}
        className={cn(
          "w-full text-left px-2 py-1.5 rounded-md text-sm transition-colors",
          active === null
            ? "bg-primary/10 text-primary font-medium"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        )}
      >
        All Categories
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            "w-full text-left px-2 py-1.5 rounded-md text-sm transition-colors",
            active === cat.slug
              ? "bg-primary/10 text-primary font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          )}
        >
          {cat.icon} {cat.name}
        </button>
      ))}
    </div>
  );
}
