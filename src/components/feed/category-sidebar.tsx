"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Category } from "@/lib/types";
import { defaultCategories } from "@/lib/categories";

interface CategorySidebarProps {
  active: string | null;
  onChange: (slug: string | null) => void;
}

export function CategorySidebar({ active, onChange }: CategorySidebarProps) {
  const [categories, setCategories] = useState<Category[]>(defaultCategories);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-0.5">
      <div className="flex items-center justify-between mb-3 px-2">
        <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
          Categories
        </h3>
        <Link
          href="/admin/categories"
          className="text-slate-300 hover:text-primary transition-colors"
          title="Add category"
        >
          <Plus className="h-3.5 w-3.5" />
        </Link>
      </div>
      <button
        onClick={() => onChange(null)}
        className={cn(
          "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
          active === null
            ? "bg-primary/10 text-primary font-medium"
            : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
        )}
      >
        All Categories
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
            active === cat.slug
              ? "bg-primary/10 text-primary font-medium"
              : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          )}
        >
          {cat.icon} {cat.name}
        </button>
      ))}
    </div>
  );
}
