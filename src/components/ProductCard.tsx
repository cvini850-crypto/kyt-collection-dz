"use client";

import { useState } from "react";
import { BOTTLE_SIZES, formatDZD, type Perfume, type SizeKey } from "@/data/perfumes";
import { useShop } from "@/lib/store";

export default function ProductCard({ perfume, index = 0 }: { perfume: Perfume; index?: number }) {
  const { addToCart, setQuickOrder, setCartOpen } = useShop();
  const [size, setSize] = useState<SizeKey>("medium");
  const [added, setAdded] = useState(false);

  const activeSize = BOTTLE_SIZES.find((s) => s.key === size)!;

  const handleAdd = () => {
    addToCart(perfume, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      className="glass-card group reveal relative flex flex-col overflow-hidden rounded-[24px]"
      style={{ transitionDelay: `${(index % 8) * 60}ms` }}
    >
      {/* ── Visual ── */}
      <div className={`relative overflow-hidden bg-gradient-to-b ${perfume.accent}`}>
        <div className="absolute inset-0 bg-[radial-gradient(300px_180px_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={perfume.image}
          alt={`${perfume.nameAr} — ${perfume.nameLatin}`}
          loading="lazy"
          className="bottle-glow mx-auto h-60 w-full object-cover object-center sm:h-64"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0d0d] to-transparent" />

        {/* Badges */}
        <div className="absolute right-3 top-3 flex flex-col items-end gap-2">
          {perfume.badgeAr && (
            <span className="gold-surface rounded-full px-3 py-1 text-[11px] font-extrabold text-black shadow-lg">
              {perfume.badgeAr}
            </span>
          )}
          {perfume.isNew && !perfume.badgeAr && (
            <span className="rounded-full border border-[#d4af37]/50 bg-black/60 px-3 py-1 text-[11px] font-bold text-[#f1df9a] backdrop-blur">
              جديد
            </span>
          )}
        </div>
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/55 px-3 py-1 text-[11px] font-medium text-stone-300 backdrop-blur">
          {perfume.tagAr}
        </span>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 backdrop-blur">
          <span className="text-[13px] text-[#d4af37]">★</span>
          <span className="text-[12px] font-bold text-stone-100">{perfume.rating.toFixed(1)}</span>
          <span className="text-[11px] text-stone-400">({perfume.reviewsCount})</span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-latin text-[11px] uppercase text-[#d4af37]/80">{perfume.nameLatin}</p>
        <h3 className="font-display mt-1 text-2xl font-bold leading-snug text-stone-50 transition-colors duration-300 group-hover:text-[#f7ecc0]">
          {perfume.nameAr}
        </h3>
        <p className="mt-1 text-[12px] font-medium text-stone-500">{perfume.categoryLabelAr}</p>

        {/* Notes */}
        <div className="mt-3 rounded-2xl border border-[#d4af37]/12 bg-black/30 p-3">
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M12 3c3 4.5 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3-6.5 6-11Z" />
            </svg>
            النوتات العطرية
          </p>
          <p className="text-[13px] leading-6 text-stone-300">{perfume.notesAr}</p>
        </div>

        {/* Size selector */}
        <p className="mb-2 mt-4 text-[12px] font-bold text-stone-400">اختر الحجم:</p>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="حجم القارورة">
          {BOTTLE_SIZES.map((s) => {
            const active = s.key === size;
            return (
              <button
                key={s.key}
                role="radio"
                aria-checked={active}
                onClick={() => setSize(s.key)}
                className={`rounded-xl border px-1 py-2 text-center transition-all duration-300 ${
                  active
                    ? "tab-active border-transparent"
                    : "border-[#d4af37]/20 bg-white/[0.03] text-stone-300 hover:border-[#d4af37]/50 hover:bg-[#d4af37]/8"
                }`}
              >
                <span className="block text-[12px] font-extrabold leading-tight">{s.shortAr}</span>
                <span className={`block text-[11px] font-bold leading-tight ${active ? "text-black/70" : "text-[#d4af37]"}`}>
                  {s.price} دج
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-center text-[11px] text-stone-500">{activeSize.detailAr}</p>

        {/* Price + CTA */}
        <div className="mt-4 flex items-end justify-between border-t border-[#d4af37]/12 pt-4">
          <div>
            <p className="text-[11px] text-stone-500">{activeSize.labelAr}</p>
            <p key={size} className="gold-text animate-pop-in font-display text-[26px] font-bold leading-none">
              {formatDZD(activeSize.price)}
            </p>
          </div>
          <button
            onClick={handleAdd}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-300 ${
              added
                ? "border-green-400 bg-green-500/20 text-green-300"
                : "border-[#d4af37]/40 text-[#f1df9a] hover:bg-[#d4af37]/15 hover:border-[#d4af37]"
            }`}
            aria-label="أضف إلى السلة"
            title="أضف إلى السلة"
          >
            {added ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
                <circle cx="9.5" cy="20.5" r="1.3" /><circle cx="17" cy="20.5" r="1.3" />
              </svg>
            )}
          </button>
        </div>

        <button
          onClick={() => setQuickOrder({ perfume, size })}
          className="btn-gold mt-3 w-full rounded-2xl py-3.5 text-[15px]"
        >
          اطلب الآن — {activeSize.price} دج
        </button>
        <button
          onClick={() => { addToCart(perfume, size); setCartOpen(true); }}
          className="mt-2 w-full rounded-2xl py-2.5 text-[13px] font-bold text-stone-400 transition hover:text-[#f1df9a]"
        >
          أضف إلى السلة وتابع التسوق ←
        </button>
      </div>
    </article>
  );
}
