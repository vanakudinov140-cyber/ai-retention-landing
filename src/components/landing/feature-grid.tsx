import {
  advantages,
  galleryCars,
  services,
  testimonials,
  transformations,
} from "@/data/landing";
import Image from "next/image";

export function FeatureGrid() {
  return (
    <section id="services" className="scroll-reveal relative px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-amber-100/12 to-transparent" />
      <div className="absolute right-0 top-28 -z-10 size-72 rounded-full bg-amber-100/[0.035] blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80 sm:text-sm">
              Услуги студии
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Полный цикл ухода и защиты
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8 lg:justify-self-end">
            Работаем не на поток: каждый автомобиль проходит осмотр, подбор
            составов, тестовый участок и финальную инспекцию под студийным светом.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="luxury-panel group rounded-[1.5rem] border border-white/10 bg-white/[0.028] p-5 shadow-xl shadow-black/10 transition duration-500 hover:-translate-y-1 hover:border-amber-100/20 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-black/35 sm:rounded-[1.75rem] sm:p-6"
            >
              <div className="relative mb-5 h-36 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                <Image
                  src={service.image}
                  alt={`${service.title} для премиального автомобиля`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-80 saturate-[0.9] transition duration-700 group-hover:scale-[1.04] group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
                <div className="absolute inset-x-5 top-6 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              </div>
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-amber-100/50">
                    0{index + 1} · {service.eyebrow}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
                </div>
                <div className="size-10 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.14] via-amber-100/[0.06] to-white/[0.02] transition duration-500 group-hover:border-amber-100/20 group-hover:bg-white/[0.08]" />
              </div>
              <p className="mt-4 leading-7 text-slate-400">{service.description}</p>
            </article>
          ))}
        </div>

        <div id="before-after" className="scroll-reveal mt-20 sm:mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80 sm:text-sm">
              До / после
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Трансформация под светом
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {transformations.map((item) => (
              <article
                key={item.car}
                className="luxury-panel overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950/70 shadow-2xl shadow-black/30 transition duration-500 hover:-translate-y-1 hover:border-amber-100/20"
              >
                <div className="relative h-60 bg-zinc-950">
                  <Image
                    src={item.image}
                    alt={`${item.car} после премиального детейлинга`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover saturate-[0.92] transition duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.62),transparent_52%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.72))]" />
                  <div className="absolute inset-x-8 top-12 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <div className="absolute inset-y-0 left-0 w-1/2 bg-black/30 backdrop-blur-[1px]" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-slate-300">
                    До
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-amber-100/20 bg-amber-100/10 px-3 py-1 text-xs text-amber-100">
                    После
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{item.car}</h3>
                  <div className="mt-4 grid gap-3 text-sm leading-6">
                    <p className="text-slate-500">{item.before}</p>
                    <p className="text-slate-300">{item.after}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="scroll-reveal mt-20 grid gap-5 sm:mt-28 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="luxury-panel rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.062] to-white/[0.02] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80">
              Почему выбирают нас
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Деталь важнее скорости
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Мы работаем с автомобилем как с предметом коллекции: спокойно,
              точно и только теми составами, которые подходят конкретному лаку,
              коже и режиму эксплуатации.
            </p>
          </div>
          <div className="grid gap-3">
            {advantages.map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.028] p-4 transition duration-500 hover:-translate-y-0.5 hover:border-amber-100/20 hover:bg-white/[0.052] sm:p-5"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-slate-950">
                  {index + 1}
                </span>
                <p className="leading-7 text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="gallery" className="scroll-reveal mt-20 sm:mt-28">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80 sm:text-sm">
                Галерея
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Атмосфера luxury garage
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-400">
              Тёмный бокс, контролируемый свет, чистые отражения и спокойный
              процесс без суеты.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryCars.map((car, index) => (
              <article
                key={car.model}
                className="luxury-panel group relative min-h-72 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(135deg,rgba(39,39,42,0.88),rgba(3,7,18,0.98))] p-5 shadow-2xl shadow-black/25 transition duration-700 hover:-translate-y-1 hover:border-amber-100/20"
              >
                <Image
                  src={car.image}
                  alt={`${car.model} в премиальной детейлинг студии`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-[0.78] saturate-[0.9] transition duration-700 group-hover:scale-[1.045] group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.82)),linear-gradient(90deg,rgba(0,0,0,0.48),transparent_55%)]" />
                <div className="absolute inset-x-6 top-12 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-70" />
                <div className="light-streak left-5 top-28 w-[72%] rotate-[-9deg] opacity-30 transition duration-700 group-hover:opacity-60" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute right-5 top-5 text-xs text-slate-600">
                  0{index + 1}
                </span>
                <div className="relative mt-36">
                  <h3 className="text-xl font-semibold">{car.model}</h3>
                  <p className="mt-2 text-sm text-amber-100/70">{car.finish}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="scroll-reveal mt-20 sm:mt-28">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80 sm:text-sm">
              Отзывы
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Клиенты возвращаются за ощущением нового авто
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {testimonials.map((review) => (
              <article
                key={review.name}
                className="luxury-panel rounded-[1.75rem] border border-white/10 bg-white/[0.028] p-6 transition duration-500 hover:-translate-y-1 hover:border-amber-100/15 hover:bg-white/[0.048]"
              >
                <p className="text-4xl leading-none text-amber-100/30">“</p>
                <p className="-mt-2 text-lg leading-8 text-slate-200">{review.text}</p>
                <p className="mt-6 text-sm font-semibold text-amber-100/80">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
