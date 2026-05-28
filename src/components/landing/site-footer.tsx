export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-100/20 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-slate-300">Apex Detail</p>
          <p className="mt-2">© 2026. Премиальный детейлинг и защита автомобилей.</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a href="#" className="transition duration-300 hover:text-white">
            Услуги
          </a>
          <a href="#" className="transition duration-300 hover:text-white">
            Галерея
          </a>
          <a href="#" className="transition duration-300 hover:text-white">
            Контакты
          </a>
        </div>
      </div>
    </footer>
  );
}
