import { aiInsights, clientStats, features, workflow } from "@/data/landing";

export function FeatureGrid() {
  return (
    <section id="signals" className="scroll-reveal relative px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300 sm:text-sm">
              Сигнальный слой
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Риск, который можно объяснить
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8 lg:justify-self-end">
            RetainAI не показывает абстрактный балл. Платформа связывает риск
            с конкретными событиями: кто перестал пользоваться продуктом, где
            сорвался SLA и какой сценарий должен взять CSM.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3">
          {clientStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-white/15 hover:bg-white/[0.045] sm:rounded-[1.75rem] sm:p-6"
            >
              <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-5">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="group rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-violet-950/20 sm:rounded-[1.75rem] sm:p-6"
              >
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      0{index + 1} · {feature.metric}
                    </p>
                    <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
                  </div>
                  <div className="size-10 rounded-2xl border border-white/10 bg-white/[0.04] transition group-hover:bg-white/[0.08]" />
                </div>
                <p className="mt-4 leading-7 text-slate-400">{feature.description}</p>
              </article>
            ))}
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-2.5 shadow-2xl shadow-slate-950/35 sm:rounded-[2rem] sm:p-4">
            <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4 sm:rounded-[1.5rem] sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 sm:gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-cyan-200 sm:tracking-[0.22em]">
                    AI-инсайты
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                    Что увидела модель
                  </h3>
                </div>
                <span className="hidden rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 sm:block">
                  обновлено 4 мин назад
                </span>
              </div>

              <div className="mt-5 space-y-3 sm:space-y-4">
                {aiInsights.map((item) => (
                  <article
                    key={item.account}
                    className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 transition duration-300 hover:border-white/15 hover:bg-slate-950/70"
                  >
                    <p className="text-sm font-semibold text-white">{item.account}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{item.insight}</p>
                    <p className="mt-3 rounded-xl bg-white/[0.04] px-3 py-2 text-sm text-cyan-100">
                      {item.action}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-reveal mt-14 rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.065] to-white/[0.025] p-5 sm:mt-20 sm:rounded-[2rem] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200 sm:text-sm">
                Операционный контур
              </p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Сигнал не остаётся в отчёте
              </h3>
              <p className="mt-4 leading-7 text-slate-400">
                Каждая рекомендация привязана к владельцу аккаунта, сроку и
                ожидаемому влиянию на продление.
              </p>
            </div>
            <div className="space-y-4">
              {workflow.map((step, index) => (
                <div
                  key={step.title}
                className="flex gap-4 rounded-2xl border border-white/10 bg-slate-950/45 p-4 sm:p-5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-slate-950">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{step.title}</p>
                    <p className="mt-1 leading-7 text-slate-300">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
