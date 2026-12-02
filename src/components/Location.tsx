"use client";

import { STORE } from "@/lib/wilayas";

const HOURS = [
  { day: "السبت — الخميس", time: "9:00 صباحاً – 8:00 مساءً" },
  { day: "الجمعة", time: "2:00 مساءً – 8:00 مساءً" },
];

export default function Location() {
  return (
    <section id="location" className="relative scroll-mt-28 overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_450px_at_50%_100%,rgba(212,175,55,0.07),transparent_65%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="font-latin text-[12px] uppercase tracking-[0.3em] text-[#d4af37]">Notre Boutique — Sétif</p>
          <h2 className="font-display mt-3 text-4xl font-bold text-stone-50 sm:text-5xl">
            موقعنا في <span className="gold-text">ولاية سطيف</span>
          </h2>
          <div className="gold-hairline mx-auto mt-5 w-40" />
          <p className="mt-5 leading-8 text-stone-400">
            زوروا متجرنا الفيزيائي في قلب مدينة سطيف — جرّبوا العطور قبل الشراء واستفيدوا من استشارة خبرائنا مجاناً.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* Info card */}
          <div className="reveal glass-card rounded-[28px] p-7 sm:p-9 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full gold-surface text-black">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-stone-50">KYT COLLECTION</h3>
                <p className="text-[13px] text-[#d4af37]">ولاية سطيف، الجزائر</p>
              </div>
            </div>

            <div className="mt-7 space-y-5 text-[14px] leading-7">
              <div className="flex gap-3">
                <span className="mt-1 text-[#d4af37]">◈</span>
                <p className="text-stone-300"><span className="font-bold text-stone-100">العنوان: </span>{STORE.addressAr}</p>
              </div>
              <div className="flex gap-3">
                <span className="mt-1 text-[#d4af37]">◈</span>
                <div className="text-stone-300">
                  <p className="font-bold text-stone-100">أوقات العمل:</p>
                  {HOURS.map((h) => (
                    <p key={h.day} className="mt-1 flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] px-4 py-2">
                      <span>{h.day}</span>
                      <span className="font-bold text-[#f1df9a]">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-1 text-[#d4af37]">◈</span>
                <p className="text-stone-300" dir="ltr"><span className="font-bold text-stone-100">الهاتف: </span><a href={`tel:+213${STORE.phone.slice(1)}`} className="text-[#f1df9a] transition hover:text-[#d4af37]" dir="ltr">+213 {STORE.phoneDisplay}</a></p>
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              <a href={STORE.whatsapp} target="_blank" rel="noreferrer" className="btn-gold flex items-center justify-center gap-2 rounded-2xl py-4 text-[15px]">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.1 1c.4.2.6.3.7.4 0 .2 0 .7-.2 1.1Z" />
                </svg>
                اطلب مباشرة عبر واتساب
              </a>
              <a href={`tel:+213${STORE.phone.slice(1)}`} className="btn-outline-gold flex items-center justify-center gap-2 rounded-2xl py-4 text-[15px] font-bold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5.5C3 4.1 4.1 3 5.5 3h2L9.5 8 7.5 9.5a12 12 0 0 0 7 7L16 14.5l5 2v2c0 1.4-1.1 2.5-2.5 2.5C10.4 21 3 13.6 3 5.5Z" />
                </svg>
                اتصل بنا الآن
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="reveal relative overflow-hidden rounded-[28px] border border-[#d4af37]/25 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] lg:col-span-3" style={{ transitionDelay: "120ms" }}>
            <div className="dark-map h-[380px] w-full sm:h-[480px] lg:h-full lg:min-h-[540px]">
              <iframe
                title="خريطة متجر KYT COLLECTION — سطيف"
                src="https://www.openstreetmap.org/export/embed.html?bbox=5.38%2C36.15%2C5.46%2C36.23&layer=mapnik&marker=36.1911%2C5.4137"
                loading="lazy"
              />
            </div>
            {/* Overlay pin card */}
            <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm rounded-2xl border border-[#d4af37]/30 bg-[#0a0a0a]/90 p-4 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4af37] opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#d4af37]" />
                </span>
                <p className="text-[14px] font-bold text-stone-100">KYT COLLECTION — وسط مدينة سطيف</p>
              </div>
              <p className="mt-1.5 text-[12px] leading-6 text-stone-400">36.1911° N, 5.4137° E — بالقرب من وسط المدينة، ولاية سطيف 19000</p>
              <a
                href="https://www.openstreetmap.org/?mlat=36.1911&mlon=5.4137#map=15/36.1911/5.4137"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-[13px] font-bold text-[#d4af37] transition hover:text-[#f1df9a]"
              >
                فتح في خرائط جوجل ←
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
