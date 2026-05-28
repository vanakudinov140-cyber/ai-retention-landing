import { contactOptions } from "@/data/landing";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-reveal relative px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-amber-100/12 to-transparent" />
      <div className="luxury-panel mx-auto max-w-6xl rounded-[1.75rem] border border-white/10 bg-white/[0.032] p-2.5 shadow-2xl shadow-black/45 transition duration-500 hover:border-white/15 sm:rounded-[2rem] sm:p-3">
        <div className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-[radial-gradient(circle_at_18%_0%,rgba(212,175,55,0.14),transparent_30%),linear-gradient(135deg,rgba(24,24,27,0.96),rgba(3,7,18,0.98))] p-5 sm:rounded-[1.5rem] sm:p-8 lg:p-12">
          <div className="light-streak left-10 top-10 w-[72%] rotate-[-5deg]" />
          <div className="grid gap-9 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-100/80 sm:text-sm">
                Запись по времени
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Подберём уход под ваш автомобиль
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-slate-300 sm:leading-8">
                Напишите нам модель, цвет, год и желаемый результат. Мастер
                предложит программу работ, сроки и ориентир по стоимости до визита.
              </p>
              <div className="mt-7 grid gap-3 sm:mt-8 sm:grid-cols-3">
                {["Осмотр по записи", "Фотоотчёт этапов", "Гарантия качества"].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-sm text-slate-300 transition duration-300 hover:border-amber-100/20 hover:bg-white/[0.05]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5 sm:rounded-[1.75rem] sm:p-6">
              <p className="text-sm text-slate-400">Связаться со студией</p>
              <div className="mt-5 grid gap-3">
                <a
                  href="https://t.me/detailstudio"
                  className="metal-sheen rounded-full bg-white px-6 py-4 text-center text-sm font-semibold text-slate-950 shadow-[0_18px_60px_rgba(255,255,255,0.12)] transition duration-500 hover:-translate-y-0.5 hover:bg-amber-50 active:translate-y-0"
                >
                  Записаться через Telegram
                </a>
                <a
                  href="https://wa.me/79990000000"
                  className="rounded-full border border-white/15 bg-white/[0.035] px-6 py-4 text-center text-sm font-semibold text-white transition duration-500 hover:-translate-y-0.5 hover:border-amber-100/25 hover:bg-white/10 active:translate-y-0"
                >
                  Написать в WhatsApp
                </a>
              </div>
              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                {contactOptions.map((item) => (
                  <p key={item} className="text-sm text-slate-400">
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
