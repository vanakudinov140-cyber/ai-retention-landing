import { pricingBullets } from "@/data/landing";

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-reveal relative px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-2.5 shadow-2xl shadow-slate-950/45 transition duration-300 hover:border-white/15 sm:rounded-[2rem] sm:p-3">
        <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/90 p-5 sm:rounded-[1.5rem] sm:p-8 lg:p-12">
          <div className="grid gap-9 lg:grid-cols-[1fr_0.88fr] lg:items-center lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300 sm:text-sm">
                Корпоративный пилот
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Система удержания, встроенная в вашу операционку
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-slate-300 sm:leading-8">
                Мы подключаем источники, обучаем модель на ваших исторических
                данных о продлениях и передаём команде первые рабочие сценарии.
              </p>
              <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-3">
                {["2 недели пилот", "6 источников данных", "CSM + RevOps сессия"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-300 transition duration-300 hover:border-white/15 hover:bg-white/[0.05]"
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 sm:rounded-[1.75rem] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-400">Пилотный контур от</p>
                <span className="rounded-full border border-cyan-200/10 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                  ограниченный запуск
                </span>
              </div>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-4xl font-semibold sm:text-5xl">$2,5K</span>
                <span className="pb-2 text-slate-400">/ месяц</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Цена зависит от числа аккаунтов, источников данных и глубины
                интеграции в RevOps-процессы.
              </p>
              <ul className="mt-6 space-y-3">
                {pricingBullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3 text-slate-300">
                    <span className="size-1.5 rounded-full bg-cyan-300" />
                    {bullet}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:sales@retainai.example"
                className="mt-8 block rounded-full bg-white px-6 py-4 text-center text-sm font-semibold text-slate-950 shadow-[0_18px_60px_rgba(255,255,255,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-violet-100 active:translate-y-0"
              >
                Обсудить пилот
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
