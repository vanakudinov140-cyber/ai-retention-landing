import Image from "next/image";
import { heroHighlights, studioImages, studioStats, trustIndicators } from "@/data/landing";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 lg:px-8 lg:pb-36 lg:pt-24">
      <Image
        src={studioImages.hero}
        alt="Чёрный спортивный автомобиль в премиальном гараже"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-40 object-cover opacity-[0.18] saturate-[0.82]"
      />
      <div className="absolute inset-0 -z-30 bg-[linear-gradient(90deg,rgba(2,6,23,0.96),rgba(2,6,23,0.76)_48%,rgba(2,6,23,0.92)),linear-gradient(180deg,rgba(2,6,23,0.36),rgba(2,6,23,0.98)_88%)]" />
      <div className="cinematic-grid absolute inset-0 -z-30" />
      <div className="noise-layer absolute inset-0 -z-20" />
      <div className="absolute left-1/2 top-0 -z-20 h-[820px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18),rgba(148,163,184,0.07)_42%,transparent_70%)] blur-2xl soft-pulse" />
      <div className="orb-float absolute right-[12%] top-24 -z-10 size-44 rounded-full bg-amber-200/8 blur-3xl" />
      <div className="orb-float absolute bottom-32 left-[8%] -z-10 size-56 rounded-full bg-white/8 blur-3xl [animation-delay:1.8s]" />
      <div className="garage-floor absolute inset-x-0 bottom-0 -z-20 h-[42%]" />
      <div className="light-streak left-[8%] top-32 -z-10 w-[34rem] rotate-[-8deg]" />
      <div className="light-streak right-[4%] top-52 -z-10 w-[28rem] rotate-[7deg] opacity-25" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-slate-950 to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="reveal-up">
          <div className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.055] px-3.5 py-2 text-xs text-amber-100 shadow-2xl shadow-black/30 backdrop-blur-xl sm:mb-8 sm:px-4 sm:text-sm">
            <span className="size-2 rounded-full bg-amber-200 shadow-[0_0_18px_rgba(253,230,138,0.7)]" />
            <span className="truncate">Премиальная детейлинг-студия в Москве</span>
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[0.94] tracking-[-0.065em] text-white sm:text-6xl lg:text-8xl">
            Идеальный блеск. Без компромиссов.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:mt-7 sm:text-xl sm:leading-8">
            Детейлинг, полировка, керамика и защитная плёнка для автомобилей,
            где важны тишина процесса, точность рук и дорогой финальный вид.
          </p>

          <div className="mt-8 flex flex-col gap-5 sm:mt-10">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="metal-sheen group rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-slate-950 shadow-[0_22px_70px_rgba(212,175,55,0.14)] transition duration-500 hover:-translate-y-0.5 hover:bg-amber-50 active:translate-y-0"
              >
                Записаться на детейлинг
                <span className="ml-2 inline-block transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-center text-sm font-semibold text-white backdrop-blur transition duration-500 hover:-translate-y-0.5 hover:border-amber-100/30 hover:bg-white/10 active:translate-y-0"
              >
                Смотреть услуги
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
            {studioStats.map((metric) => (
              <div
                key={metric.label}
                className="luxury-panel rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-4 backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-amber-100/15 hover:bg-white/[0.052] sm:rounded-3xl sm:p-5"
              >
                <p className="text-2xl font-semibold text-white sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-up showcase-float [animation-delay:160ms]">
          <div className="luxury-panel relative rounded-[1.75rem] border border-white/15 bg-white/[0.045] p-2 shadow-[0_38px_130px_rgba(0,0,0,0.92)] backdrop-blur-2xl sm:rounded-[2.25rem] sm:p-3">
            <div className="absolute -inset-px -z-10 rounded-[2.25rem] bg-gradient-to-br from-white/20 via-amber-200/10 to-zinc-500/10" />
            <div className="relative overflow-hidden rounded-[1.35rem] border border-white/10 bg-zinc-950/90 p-4 sm:rounded-[1.8rem] sm:p-6">
              <div className="absolute inset-x-8 top-12 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
              <div className="absolute left-1/2 top-20 h-28 w-[72%] -translate-x-1/2 rounded-full bg-white/8 blur-3xl" />
              <div className="light-streak left-8 top-28 w-[82%] rotate-[-4deg]" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-amber-100/70 sm:text-xs">
                    Studio showcase
                  </p>
                  <p className="mt-2 text-lg font-semibold sm:text-xl">Porsche 911 Carrera</p>
                </div>
                <span className="rounded-full border border-amber-100/20 bg-amber-100/10 px-3 py-1.5 text-xs text-amber-100">
                  Ceramic + PPF
                </span>
              </div>

              <div className="relative mt-10 h-56 overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-950 sm:h-72">
                <Image
                  src={studioImages.heroDetail}
                  alt="Porsche в тёмной студии с глянцевыми отражениями"
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center transition duration-700 hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.46)_72%,rgba(0,0,0,0.74)),linear-gradient(90deg,rgba(0,0,0,0.42),transparent_42%,rgba(0,0,0,0.32))]" />
                <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/[0.08] to-transparent mix-blend-screen" />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {heroHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.032] p-4 transition duration-500 hover:-translate-y-1 hover:border-amber-100/20 hover:bg-white/[0.055]"
                  >
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
