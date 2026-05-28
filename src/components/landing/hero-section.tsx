import { customerLogos, metrics, trustIndicators } from "@/data/landing";

const retentionBars = [
  { label: "Здоровье", value: 84 },
  { label: "Шанс продления", value: 71 },
  { label: "Дельта риска", value: 18 },
];

const assistantActions = [
  "Сформировать ROI-сводку для CFO",
  "Назначить разбор с техническим спонсором",
  "Поставить сценарий продления в работу",
];

const activityFeed = [
  { account: "MavenCloud", event: "риск Enterprise-сегмента снижен на 18%", tone: "text-emerald-300" },
  { account: "FinPulse", event: "нет активности владельца бюджета 12 дней", tone: "text-amber-200" },
  { account: "Atlas Desk", event: "готов сценарий восстановления для CSM-лида", tone: "text-cyan-200" },
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-36 lg:pt-24">
      <div className="cinematic-grid absolute inset-0 -z-30" />
      <div className="noise-layer absolute inset-0 -z-20" />
      <div className="absolute left-1/2 top-0 -z-20 h-[760px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.34),rgba(14,165,233,0.08)_42%,transparent_70%)] blur-2xl soft-pulse" />
      <div className="orb-float absolute right-[12%] top-24 -z-10 size-44 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="orb-float absolute bottom-32 left-[8%] -z-10 size-56 rounded-full bg-violet-400/12 blur-3xl [animation-delay:1.8s]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-slate-950 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div className="reveal-up">
          <div className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs text-violet-100 shadow-2xl shadow-violet-950/30 backdrop-blur-xl sm:mb-8 sm:px-4 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.85)]" />
            <span className="truncate">Операционная система удержания для B2B SaaS</span>
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
            Отток под контролем
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:mt-7 sm:text-xl sm:leading-8">
            RetainAI соединяет продуктовые, финансовые и CRM-сигналы, чтобы
            команда видела риск продления раньше клиента и действовала точнее.
          </p>

          <div className="mt-8 flex flex-col gap-5 sm:mt-10">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="group rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-slate-950 shadow-[0_22px_70px_rgba(124,58,237,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-violet-100 active:translate-y-0"
              >
                Получить приватное демо
                <span className="ml-2 inline-block transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#signals"
                className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-center text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 active:translate-y-0"
              >
                Смотреть платформу
              </a>
            </div>
            <div className="flex flex-wrap gap-2 text-xs leading-5 text-slate-400">
              {trustIndicators.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 transition duration-300 hover:border-white/15 hover:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-5">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06] sm:rounded-3xl sm:p-5"
              >
                <p className="text-2xl font-semibold text-white sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-up dashboard-float [animation-delay:160ms]">
          <div className="relative rounded-[1.75rem] border border-white/15 bg-white/[0.055] p-2 shadow-[0_32px_100px_rgba(15,23,42,0.9)] backdrop-blur-2xl sm:rounded-[2.25rem] sm:p-3">
            <div className="absolute -inset-px -z-10 rounded-[2.25rem] bg-gradient-to-br from-white/22 via-violet-300/10 to-cyan-300/10" />
            <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/88 p-3 sm:rounded-[1.8rem] sm:p-5">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div className="min-w-0">
                  <p className="truncate text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-xs sm:tracking-[0.28em]">
                    Командный центр · Q2 пайплайн
                  </p>
                  <p className="mt-2 text-lg font-semibold sm:text-xl">AI CRM удержания</p>
                </div>
                <div className="flex shrink-0 items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1.5 text-xs text-emerald-200 sm:px-3">
                  <span className="size-1.5 rounded-full bg-emerald-300" />
                  Онлайн
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4 sm:rounded-3xl sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                    <div>
                      <p className="text-sm text-slate-400">ARR под риском · 30 дней</p>
                      <p className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">$2,42 млн</p>
                    </div>
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                      -$410K
                    </span>
                  </div>

                  <div className="mt-6 h-32 rounded-2xl border border-white/10 bg-slate-950/60 p-3 sm:mt-7 sm:h-36">
                    <svg
                      viewBox="0 0 320 120"
                      className="h-full w-full overflow-visible"
                      role="img"
                      aria-label="График удержания клиентов"
                    >
                      <defs>
                        <linearGradient id="retentionLine" x1="0" x2="1" y1="0" y2="0">
                          <stop offset="0%" stopColor="#a78bfa" />
                          <stop offset="100%" stopColor="#67e8f9" />
                        </linearGradient>
                      </defs>
                      {[20, 45, 70, 95].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          x2="320"
                          y1={y}
                          y2={y}
                          stroke="rgba(148,163,184,0.12)"
                        />
                      ))}
                      <path
                        d="M4 92 C46 88 82 86 118 80 C158 73 192 72 226 66 C260 59 286 50 316 42"
                        fill="none"
                        stroke="rgba(148,163,184,0.28)"
                        strokeDasharray="5 8"
                        strokeLinecap="round"
                        strokeWidth="2"
                      />
                      <path
                        d="M4 88 C42 76 62 58 98 64 C140 72 150 30 194 39 C236 47 244 20 316 24"
                        fill="none"
                        stroke="url(#retentionLine)"
                        strokeLinecap="round"
                        strokeWidth="4"
                      />
                      <path
                        d="M4 88 C42 76 62 58 98 64 C140 72 150 30 194 39 C236 47 244 20 316 24"
                        fill="none"
                        stroke="rgba(103,232,249,0.22)"
                        strokeLinecap="round"
                        strokeWidth="12"
                      />
                    </svg>
                  </div>

                  <div className="mt-5 grid gap-3">
                    {retentionBars.map((bar) => (
                      <div key={bar.label}>
                        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                          <span>{bar.label}</span>
                          <span>{bar.value}{bar.label === "Дельта риска" ? " п.п." : "%"}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-violet-300 to-cyan-200"
                            style={{ width: `${bar.label === "Дельта риска" ? bar.value * 3 : bar.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4 sm:rounded-3xl sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold">AI-ассистент</p>
                      <span className="rounded-full bg-violet-300/10 px-2.5 py-1 text-xs text-violet-200">
                        уверенность 91%
                      </span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {assistantActions.map((action, index) => (
                        <div
                          key={action}
                          className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/55 p-3 text-sm text-slate-300"
                        >
                          <span className="mt-1 size-1.5 rounded-full bg-cyan-200" />
                          <span>
                            <span className="text-slate-500">0{index + 1}</span> {action}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.035] p-4 sm:rounded-3xl sm:p-5">
                    <p className="font-semibold">Активность</p>
                    <div className="mt-4 space-y-3">
                      {activityFeed.map((item) => (
                        <div key={item.account} className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-sm text-white">{item.account}</p>
                            <p className={`text-xs leading-5 ${item.tone}`}>{item.event}</p>
                          </div>
                          <span className="mt-1 size-2 rounded-full bg-white/30" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-3">
                {["Лицензии -14%", "NPS упал до 6", "Сменился куратор"].map((signal, index) => (
                  <div
                    key={signal}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{signal}</p>
                      <span className="text-sm text-violet-200">0{index + 1}</span>
                    </div>
                    <div className="mt-4 h-1.5 rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"
                        style={{ width: `${78 - index * 14}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-reveal mx-auto mt-14 flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-white/10 pt-7 text-sm font-semibold tracking-[0.18em] text-slate-500 sm:mt-20 sm:gap-x-10 sm:pt-8 sm:tracking-[0.28em]">
        {customerLogos.map((logo) => (
          <span key={logo.name} className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[10px] text-slate-300">
              {logo.name.slice(0, 2).toUpperCase()}
            </span>
            <span>
              <span className="block text-slate-300">{logo.name}</span>
              <span className="block text-[10px] font-medium tracking-[0.16em] text-slate-600">
                {logo.segment}
              </span>
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
