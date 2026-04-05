"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

const colorOptions = [
  { label: "Blue", value: "bg-blue-500 text-white border-blue-500" },
  { label: "Emerald", value: "bg-emerald-500 text-white border-emerald-500" },
  { label: "Violet", value: "bg-violet-500 text-white border-violet-500" },
  { label: "Pink", value: "bg-pink-500 text-white border-pink-500" },
  { label: "Amber", value: "bg-amber-500 text-white border-amber-500" },
  { label: "Cyan", value: "bg-cyan-500 text-white border-cyan-500" },
  { label: "Orange", value: "bg-orange-500 text-white border-orange-500" },
  { label: "Indigo", value: "bg-indigo-500 text-white border-indigo-500" },
  { label: "Rose", value: "bg-rose-500 text-white border-rose-500" },
  { label: "Teal", value: "bg-teal-500 text-white border-teal-500" },
  { label: "Lime", value: "bg-lime-500 text-white border-lime-500" },
  { label: "Red", value: "bg-red-500 text-white border-red-500" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [icon, setIcon] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(colorOptions[0].value);
  const [slugEdited, setSlugEdited] = useState(false);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(slug: string, name: string) {
    if (!confirm(`Delete "${name}"? Posts in this category won't be deleted but will show no category.`)) return;

    const res = await fetch("/api/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });

    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.slug !== slug));
    }
  }

  useEffect(() => {
    if (!slugEdited) {
      setSlug(slugify(name));
    }
  }, [name, slugEdited]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setSaving(true);

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug, icon, description, color }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to create category");
        return;
      }

      const newCat = await res.json();
      setCategories((prev) => [...prev, newCat]);
      setName("");
      setSlug("");
      setIcon("");
      setDescription("");
      setColor(colorOptions[0].value);
      setSlugEdited(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-700 mb-8 transition-colors font-medium"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to feed
      </Link>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
        Manage Categories
      </h1>
      <p className="text-slate-500 mb-10">
        Add new categories for the community. Existing categories are shown
        below.
      </p>

      {/* Existing categories */}
      <div className="mb-10">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Current Categories
        </h2>
        {loading ? (
          <div className="flex gap-2 flex-wrap">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-7 w-28 rounded bg-slate-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <div key={cat.slug} className="group relative">
                <Badge
                  className={`text-sm px-3 py-1 pr-7 font-medium border ${cat.color}`}
                >
                  {cat.icon} {cat.name}
                </Badge>
                <button
                  onClick={() => handleDelete(cat.slug, cat.name)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 rounded-full p-0.5 hover:bg-white/40"
                  title={`Delete ${cat.name}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create form */}
      <div className="border border-slate-200 rounded-xl p-6 bg-white">
        <h2 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-2">
          <Plus className="h-5 w-5 text-primary" />
          New Category
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Health & Fitness"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setSlugEdited(true);
                }}
                placeholder="health-fitness"
                required
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Icon (emoji)
              </label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="💪"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Color
              </label>
              <div className="flex flex-wrap gap-1.5">
                {colorOptions.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setColor(opt.value)}
                    className={`w-7 h-7 rounded-md border-2 transition-all ${opt.value.split(" ")[0]} ${
                      color === opt.value
                        ? "border-slate-900 scale-110"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    title={opt.label}
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of this category"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40"
            />
          </div>

          {/* Preview */}
          {name && (
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <span className="text-xs text-slate-400 uppercase tracking-wide">
                Preview:
              </span>
              <Badge
                className={`text-sm px-3 py-1 font-medium border ${color}`}
              >
                {icon || "📁"} {name}
              </Badge>
            </div>
          )}

          {error && (
            <p className="text-sm text-red-600 font-medium">{error}</p>
          )}

          {success && (
            <p className="text-sm text-emerald-600 font-medium">
              Category created!
            </p>
          )}

          <Button
            type="submit"
            disabled={saving || !name || !slug}
            className="bg-primary hover:bg-primary/90 text-white font-medium"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Create Category"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
