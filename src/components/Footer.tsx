"use client";

import { STORE } from "@/lib/wilayas";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#d4af37]/15 bg-[#060606]">
      <div className="gold-hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full gold-surface">
                <span className="font-latin text-lg font-bold text-black">K</span>
              </span>
              <div>
                <p className="gold-text font-latin text-lg font-bold">KYT COLLECTION</p>
                <p className="text-[11px] text-stone-500">عطور عالمية فاخرة</p>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-7 text-stone-400">
              وجهتك الأولى للعطور العالمية والنيش في ولاية سطيف — تركيز عالٍ، ثبات يدوم،
              وتوصيل لجميع الولايات مع الدفع عند الاستلام.
            </p>
            <div className="mt-4 flex gap-2">
              {["فيسبوك", "انستغرام", "تيك توك"].map((s) => (
                <span key={s} className="cursor-pointer rounded-full border border-[#d4af37]/25 px-4 py-1.5 text-[12px] font-bold text-stone-300 transition hover:border-[#d4af37] hover:text-[#f1df9a] hover:bg-[#d4af37]/10">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-lg font-bold text-[#f1df9a]">روابط سريعة</h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                ["#home", "الرئيسية"],
                ["#catalog", "تشكيلة العطور"],
                ["#bestsellers", "الأكثر مبيعاً"],
                ["#location", "موقعنا في سطيف"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-stone-400 transition hover:text-[#d4af37]">← {label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sizes & prices */}
          <div>
            <h4 className="font-display text-lg font-bold text-[#f1df9a]">الأحجام والأسعار</h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-stone-400">
              <li className="flex justify-between rounded-xl bg-white/[0.03] px-4 py-2"><span>حجم صغير</span><span className="font-bold text-[#f1df9a]">250 دج</span></li>
              <li className="flex justify-between rounded-xl bg-white/[0.03] px-4 py-2"><span>حجم متوسط</span><span className="font-bold text-[#f1df9a]">300 دج</span></li>
              <li className="flex justify-between rounded-xl bg-white/[0.03] px-4 py-2"><span>حجم كبير</span><span className="font-bold text-[#f1df9a]">1000 دج</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-bold text-[#f1df9a]">تواصل معنا</h4>
            <ul className="mt-4 space-y-3 text-[13px] leading-6 text-stone-400">
              <li>{STORE.addressAr}</li>
              <li dir="ltr" className="text-right"><a href={`tel:+213${STORE.phone.slice(1)}`} className="transition hover:text-[#d4af37]">+213 {STORE.phoneDisplay}</a></li>
              <li>{STORE.hoursAr}</li>
            </ul>
            <a href={STORE.whatsapp} target="_blank" rel="noreferrer" className="btn-gold mt-4 inline-block rounded-full px-6 py-2.5 text-[13px]">
              واتساب مباشر
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#d4af37]/10 pt-7 text-center sm:flex-row sm:text-right">
          <p className="text-[13px] text-stone-500">
            © {new Date().getFullYear()} <span className="font-bold text-[#d4af37]">KYT COLLECTION</span> — جميع الحقوق محفوظة • سطيف، الجزائر
          </p>
          <p className="text-[12px] text-stone-600">توصيل لـ 58 ولاية • الدفع عند الاستلام</p>
        </div>
      </div>
    </footer>
  );
}
