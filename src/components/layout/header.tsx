import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/layout/search-bar";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto max-w-5xl flex items-center justify-between h-16 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground">
            AIShare
          </span>
        </Link>

        <div className="hidden sm:block flex-1 max-w-sm mx-8">
          <SearchBar />
        </div>

        <Link href="/submit">
          <Button
            size="sm"
            className="gap-1.5 bg-primary hover:bg-primary/90 text-white font-medium shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </Link>
      </div>
    </header>
  );
}
