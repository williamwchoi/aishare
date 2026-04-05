"use client";

import { cn } from "@/lib/utils";

const tabs = [
  { key: "trending", label: "Trending" },
  { key: "new", label: "New" },
  { key: "top", label: "Top" },
] as const;

interface FeedTabsProps {
  active: string;
  onChange: (tab: string) => void;
}

export function FeedTabs({ active, onChange }: FeedTabsProps) {
  return (
    <div className="flex gap-1 border-b border-slate-100 mb-5">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            "px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px",
            active === tab.key
              ? "border-primary text-primary"
              : "border-transparent text-slate-400 hover:text-slate-700"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
