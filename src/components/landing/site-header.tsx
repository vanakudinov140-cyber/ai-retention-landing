import { navItems } from "@/data/landing";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-slate-950/[0.58] backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
      <a href="#" className="flex items-center gap-3" aria-label="Главная RetainAI">
        <span className="grid size-9 place-items-center rounded-2xl border border-white/10 bg-white text-sm font-black text-slate-950 shadow-[0_0_34px_rgba(168,85,247,0.24)] sm:size-10">
          R
        </span>
        <span className="text-base font-semibold tracking-tight sm:text-lg">RetainAI</span>
      </a>

      <nav className="hidden items-center gap-7 rounded-full border border-white/10 bg-white/[0.035] px-5 py-2.5 text-sm text-slate-300 md:flex">
        {navItems.map((item) => (
          <a key={item} href="#" className="transition hover:text-white">
            {item}
          </a>
        ))}
      </nav>

      <a
        href="#pricing"
        className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-white/10 active:translate-y-0 sm:px-5"
      >
        <span className="hidden sm:inline">Запросить демо</span>
        <span className="sm:hidden">Демо</span>
      </a>
      </div>
    </header>
  );
}
