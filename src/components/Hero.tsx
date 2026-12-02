"use client";

import { STORE } from "@/lib/wilayas";

const STATS = [
  { value: "+14", label: "عطراً عالمياً فاخراً" },
  { value: "58", label: "ولاية نغطيها بالتوصيل" },
  { value: "100%", label: "الدفع عند الاستلام" },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden pt-36 pb-16 sm:pt-40 lg:pt-44">
      {/* ── Background layers ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_500px_at_80%_10%,rgba(212,175,55,0.1),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(800px_600px_at_15%_60%,rgba(212,175,55,0.07),transparent_60%)]" />
        {/* Fine pattern */}
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(212,175,55,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.6)_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:px-8">
        {/* ── RIGHT (text) — first in RTL ── */}
        <div className="relative z-10 rounded-[28px] border border-[#d4af37]/12 bg-gradient-to-bl from-black/80 via-[#0d0c07]/85 to-[#141007]/70 p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-10 lg:p-12">
          <div className="gold-hairline mb-6 w-24" />
          <p className="animate-fade-up mb-4 flex items-center gap-2 text-[13px] font-medium tracking-wide text-[#d4af37] sm:text-sm">
            <span className="inline-block h-1.5 w-1.5 animate-glow rounded-full bg-[#d4af37]" />
            العلامة التجارية: KYT COLLECTION — عطور عالمية فاخرة
          </p>
          <h1
            className="font-display animate-fade-up text-[42px] font-bold leading-[1.25] text-stone-50 sm:text-6xl lg:text-[64px]"
            style={{ animationDelay: "0.1s" }}
          >
            فن العطور
            <br />
            <span className="gold-text">العالمية الفاخرة</span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-xl text-[16px] leading-8 text-stone-300 sm:text-lg sm:leading-9"
            style={{ animationDelay: "0.2s" }}
          >
            أرقى العطور العالمية والنيش بتركيز عالٍ وثبات يدوم طويلاً —
            <span className="font-bold text-[#f1df9a]"> متوفرة الآن في ولاية سطيف</span> مع
            التوصيل السريع لجميع الولايات والدفع عند الاستلام.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.3s" }}>
            <a
              href="#catalog"
              className="btn-outline-gold group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[16px] font-bold"
            >
              اكتشف التشكيلة
              <svg className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m0 0 6-6m-6 6 6 6" />
              </svg>
            </a>
            <a
              href={STORE.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-gold inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[15px]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.1 1c.4.2.6.3.7.4 0 .2 0 .7-.2 1.1Z" />
              </svg>
              اطلب عبر واتساب
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-up mt-10 grid grid-cols-3 gap-3 border-t border-[#d4af37]/12 pt-7" style={{ animationDelay: "0.4s" }}>
            {STATS.map((s) => (
              <div key={s.label} className="text-center sm:text-right">
                <p className="gold-text-static font-display text-3xl font-bold sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-[12px] leading-5 text-stone-400 sm:text-[13px]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── LEFT (bottle) — never overlapped by text ── */}
        <div className="relative z-0 flex items-center justify-center lg:min-h-[640px]">
          {/* Golden halo */}
          <div className="animate-mist pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,rgba(212,175,55,0.06)_45%,transparent_70%)] blur-2xl sm:h-[560px] sm:w-[560px]" />
          <div className="animate-spin-slow pointer-events-none absolute h-[440px] w-[440px] rounded-full border border-dashed border-[#d4af37]/20 sm:h-[560px] sm:w-[560px]" />
          <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#d4af37]/10 sm:h-[440px] sm:w-[440px]" />

          {/* Bottle */}
          <div className="animate-float-slow relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-perfume.png"
              alt="قارورة عطر فاخرة — KYT COLLECTION"
              className="bottle-glow h-[420px] w-auto rounded-[32px] object-cover shadow-2xl sm:h-[540px] lg:h-[600px]"
            />
            {/* Glass reflection sweep */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
              <div className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>
          </div>

          {/* Floating badges */}
          <div className="animate-float-slow absolute right-2 top-8 hidden rounded-2xl border border-[#d4af37]/30 bg-black/70 px-4 py-3 shadow-xl backdrop-blur-md sm:block" style={{ animationDelay: "1.2s" }}>
            <p className="text-[12px] text-stone-400">تركيز عالٍ</p>
            <p className="gold-text-static font-display text-lg font-bold">ثبات +24 ساعة</p>
          </div>
          <div className="animate-float-slow absolute bottom-10 left-2 hidden rounded-2xl border border-[#d4af37]/30 bg-black/70 px-4 py-3 shadow-xl backdrop-blur-md sm:block" style={{ animationDelay: "2s" }}>
            <div className="flex items-center gap-1 text-[#d4af37]">
              {"★★★★★".split("").map((s, i) => (<span key={i} className="text-sm">{s}</span>))}
            </div>
            <p className="mt-1 text-[12px] text-stone-300">+5000 زبون سعيد في سطيف</p>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a href="#catalog" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#d4af37]/70 transition hover:text-[#d4af37] lg:flex">
        <span className="text-[11px] tracking-widest">اكتشف المزيد</span>
        <span className="flex h-9 w-6 justify-center rounded-full border border-current pt-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
