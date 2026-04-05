export function Footer() {
  return (
    <footer className="border-t border-slate-100 py-8 px-6 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-[10px]">AI</span>
          </div>
          <span className="font-medium text-slate-500">AIShare</span>
        </div>
        <p>Built for people who want to use AI — not build it.</p>
      </div>
    </footer>
  );
}
