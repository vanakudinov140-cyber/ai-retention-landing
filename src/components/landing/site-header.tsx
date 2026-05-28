import { navItems } from "@/data/landing";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-slate-950/[0.62] shadow-[0_18px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Главная Apex Detail">
          <span className="grid size-9 place-items-center rounded-2xl border border-white/10 bg-white text-sm font-black text-slate-950 shadow-[0_0_34px_rgba(212,175,55,0.22)] sm:size-10">
            AD
          </span>
          <span className="text-base font-semibold tracking-tight sm:text-lg">Apex Detail</span>
        </a>

        <nav className="hidden items-center gap-7 rounded-full border border-white/10 bg-white/[0.035] px-5 py-2.5 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={item === "Услуги" ? "#services" : item === "Галерея" ? "#gallery" : item === "Контакты" ? "#contact" : "#before-after"}
              className="transition duration-300 hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-black/20 transition duration-500 hover:-translate-y-0.5 hover:border-amber-100/40 hover:bg-white/10 active:translate-y-0 sm:px-5"
        >
          <span className="hidden sm:inline">Записаться</span>
          <span className="sm:hidden">Запись</span>
        </a>
      </div>
    </header>
  );
}
