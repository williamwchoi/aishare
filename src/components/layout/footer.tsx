import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t py-8 px-6 mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <span>AIShare</span>
        </div>
        <p>
          Built for people who want to use AI — not build it.
        </p>
      </div>
    </footer>
  );
}
