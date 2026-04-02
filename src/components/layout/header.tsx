import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SearchBar } from "@/components/layout/search-bar";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-5xl flex items-center justify-between h-14 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>AIShare</span>
        </Link>

        <div className="hidden sm:block flex-1 max-w-sm mx-6">
          <SearchBar />
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/#posts"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Explore
          </Link>
          <Link
            href="/#waitlist"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Join Waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
