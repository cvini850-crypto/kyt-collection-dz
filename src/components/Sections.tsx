"use client";

import { STORE } from "@/lib/wilayas";

const BRANDS = [
  "DIOR", "CHANEL", "LACOSTE", "MANCERA", "TYGAR", "KAJAL",
  "BOIS IMPÉRIAL", "SCANDALE", "LE MÂLE", "INVICTUS", "KYT COLLECTION",
];

const FEATURES = [
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="18.5" r="1.6" /><circle cx="17.5" cy="18.5" r="1.6" />
      </svg>
    ),
    title: "توصيل لكل الولايات",
    desc: "نوصل طلبك أينما كنت في الجزائر — سريع وآمن حتى باب الدار.",
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2.5" y="6" width="19" height="13" rx="2.5" />
        <path strokeLinecap="round" d="M2.5 10h19M6 15h4" />
      </svg>
    ),
    title: "الدفع عند الاستلام",
    desc: "ادفع فقط عندما يصلك عطرك — ثقة كاملة وراحة بال.",
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c3 4.5 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3-6.5 6-11Z" />
        <path strokeLinecap="round" d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
      </svg>
    ),
    title: "تركيز عالٍ وثبات",
    desc: "تركيبات مركزة تدوم 12–24 ساعة على البشرة وأياماً على الملابس.",
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.5 20 6v6c0 5-3.5 8.5-8 9.5C7.5 20.5 4 17 4 12V6l8-3.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.8 12 2.2 2.2 4.2-4.4" />
      </svg>
    ),
    title: "جودة أصلية مضمونة",
    desc: "عطور فاخرة مختارة بعناية فائقة — الجودة أو استعادة الثقة.",
  },
];

const TESTIMONIALS = [
  { name: "أمين ب.", city: "سطيف", text: "السوفاج عندهم شيء خيالي، الثبات أكثر من يوم كامل والناس كلها تسألني عن العطر. أحسن متجر عطور في سطيف بلا منازع.", perfume: "ديور سوفاج" },
  { name: "سارة م.", city: "الجزائر العاصمة", text: "طلبت مانسيرا روز فانيلا ووصلني في يومين، التغليف راقي والريحة تدوم من الصباح لليل. الدفع عند الاستلام سهّل عليّ كلش.", perfume: "مانسيرا روز فانيلا" },
  { name: "يوسف ل.", city: "قسنطينة", text: "البوا إمبريال فوحانه مرعب، جربت بزاف المتاجر وهذا الوحيد اللي التركيز عنده حقيقي. نصحت به كل أصحابي.", perfume: "بوا إمبريال" },
];

export function BrandMarquee() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <div className="relative overflow-hidden border-y border-[#d4af37]/15 bg-[#0c0b06] py-5" dir="ltr">
      <div className="animate-marquee flex w-max items-center gap-10">
        {row.map((b, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-latin whitespace-nowrap text-sm uppercase text-[#d4af37]/60">{b}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#d4af37]/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <div key={f.title} className="glass-card reveal rounded-[22px] p-6 text-center" style={{ transitionDelay: `${i * 80}ms` }}>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/8 text-[#d4af37]">
              {f.icon}
            </div>
            <h3 className="font-display mt-4 text-xl font-bold text-stone-100">{f.title}</h3>
            <p className="mt-2 text-[13px] leading-7 text-stone-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Craft() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_85%_50%,rgba(212,175,55,0.07),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Image side (left visually) */}
        <div className="reveal relative order-2 flex items-center justify-center lg:order-1">
          <div className="animate-mist absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.2),transparent_70%)] blur-2xl" />
          <div className="relative grid grid-cols-2 gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/bottle-emerald.png" alt="عطر نيش فاخر" loading="lazy" className="bottle-glow mt-8 h-64 w-full rounded-3xl border border-[#d4af37]/20 object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/bottle-amber.png" alt="عطر شرقي فاخر" loading="lazy" className="bottle-glow h-64 w-full rounded-3xl border border-[#d4af37]/20 object-cover" />
          </div>
          <div className="gold-border absolute -bottom-5 rounded-2xl bg-[#0c0c0c]/90 px-6 py-3 backdrop-blur">
            <p className="text-[12px] text-stone-400">منذ الافتتاح في سطيف</p>
            <p className="gold-text-static font-display text-xl font-bold">+5000 زبون يثق بنا</p>
          </div>
        </div>
        {/* Text side */}
        <div className="reveal order-1 lg:order-2">
          <p className="font-latin text-[12px] uppercase tracking-[0.3em] text-[#d4af37]">Notre Savoir-Faire</p>
          <h2 className="font-display mt-3 text-4xl font-bold leading-snug text-stone-50 sm:text-5xl">
            لماذا يختارنا عشاق <span className="gold-text">العطور في الجزائر؟</span>
          </h2>
          <p className="mt-5 leading-9 text-stone-300">
            في <span className="font-bold text-[#f1df9a]">KYT COLLECTION</span> بسطيف، لا نبيع مجرد عطور —
            بل نختار لك تحفاً عطرية عالمية بتركيز عالٍ يفوق التوقعات. كل قارورة تمر بمراقبة جودة صارمة
            لضمان الثبات والفوحان الذي يليق بك.
          </p>
          <ul className="mt-7 space-y-4">
            {[
              "زيوت عطرية مركزة بنسبة عالية — ثبات 12 إلى 24 ساعة",
              "تشكيلة حصرية: ديزاينر، نيش، وعطور شرقية فاخرة",
              "أسعار في المتناول: من 250 دج فقط مع الدفع عند الاستلام",
              "استشارة مجانية لاختيار عطرك المثالي عبر واتساب أو في المتجر",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[15px] leading-7 text-stone-200">
                <span className="mt-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#d4af37]/15 text-[#d4af37]">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#catalog" className="btn-gold rounded-full px-7 py-3.5 text-[14px]">تسوق التشكيلة</a>
            <a href="#location" className="btn-outline-gold rounded-full px-7 py-3.5 text-[14px] font-bold">زورونا في سطيف</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="reveal mx-auto max-w-2xl text-center">
        <p className="font-latin text-[12px] uppercase tracking-[0.3em] text-[#d4af37]">Témoignages</p>
        <h2 className="font-display mt-3 text-4xl font-bold text-stone-50">ماذا يقول <span className="gold-text">زبائننا؟</span></h2>
        <div className="gold-hairline mx-auto mt-5 w-32" />
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure key={t.name} className="glass-card reveal rounded-[22px] p-6" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="text-[#d4af37]">{"★".repeat(5)}</div>
            <blockquote className="mt-3 text-[14px] leading-8 text-stone-300">«{t.text}»</blockquote>
            <figcaption className="mt-5 flex items-center justify-between border-t border-[#d4af37]/12 pt-4">
              <div>
                <p className="text-[14px] font-bold text-stone-100">{t.name}</p>
                <p className="text-[12px] text-stone-500">{t.city}</p>
              </div>
              <span className="rounded-full bg-[#d4af37]/10 px-3 py-1 text-[11px] font-bold text-[#f1df9a]">{t.perfume}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      {/* CTA banner */}
      <div className="reveal gold-border relative mt-12 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#171204] via-[#0e0d07] to-[#171204] p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_200px_at_50%_0%,rgba(212,175,55,0.15),transparent_70%)]" />
        <h3 className="font-display relative text-3xl font-bold text-stone-50 sm:text-4xl">
          جاهز لاكتشاف <span className="gold-text">عطرك المثالي؟</span>
        </h3>
        <p className="relative mx-auto mt-3 max-w-xl leading-8 text-stone-400">
          تواصل معنا الآن على واتساب وسنساعدك في اختيار العطر الأنسب لذوقك — مع التوصيل لجميع الولايات.
        </p>
        <a href={STORE.whatsapp} target="_blank" rel="noreferrer" className="btn-gold relative mt-6 inline-flex items-center gap-2 rounded-full px-8 py-4 text-[15px]">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.1 1c.4.2.6.3.7.4 0 .2 0 .7-.2 1.1Z" />
          </svg>
          تحدث معنا على واتساب
        </a>
      </div>
    </section>
  );
}
