"use client";

import { useState } from "react";
import { BOTTLE_SIZES, formatDZD, PERFUMES, type SizeKey } from "@/data/perfumes";
import { useShop } from "@/lib/store";

export default function BestSellers() {
  const { setQuickOrder, addToCart } = useShop();
  const best = PERFUMES.filter((p) => p.isBestSeller).slice(0, 4);
  const [sizes, setSizes] = useState<Record<string, SizeKey>>({});

  const sizeOf = (slug: string): SizeKey => sizes[slug] ?? "large";
  const setSize = (slug: string, s: SizeKey) => setSizes((prev) => ({ ...prev, [slug]: s }));

  return (
    <section id="bestsellers" className="relative scroll-mt-28 overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_400px_at_50%_0%,rgba(212,175,55,0.08),transparent_65%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="font-latin text-[12px] uppercase tracking-[0.3em] text-[#d4af37]">Best Sellers</p>
          <h2 className="font-display mt-3 text-4xl font-bold text-stone-50 sm:text-5xl">
            الأكثر <span className="gold-text">مبيعاً</span> في سطيف
          </h2>
          <div className="gold-hairline mx-auto mt-5 w-40" />
          <p className="mt-5 leading-8 text-stone-400">العطور التي يعشقها زبائننا — مختارات النخبة بتركيز عالٍ وثبات أسطوري.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {best.map((p, i) => {
            const size = sizeOf(p.slug);
            const price = BOTTLE_SIZES.find((s) => s.key === size)!.price;
            return (
              <article key={p.slug} className="glass-card reveal group relative flex flex-col overflow-hidden rounded-[28px] sm:flex-row" style={{ transitionDelay: `${i * 80}ms` }}>
                {/* Rank */}
                <span className="gold-text-static font-display absolute right-4 top-2 z-10 text-6xl font-bold opacity-30">0{i + 1}</span>
                {/* Image */}
                <div className="relative shrink-0 overflow-hidden sm:w-52">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.nameAr} loading="lazy" className="bottle-glow h-56 w-full object-cover sm:h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:bg-gradient-to-l" />
                </div>
                {/* Info */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-latin text-[11px] uppercase text-[#d4af37]/80">{p.nameLatin}</p>
                  <h3 className="font-display mt-1 text-[26px] font-bold text-stone-50">{p.nameAr}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-stone-400">{p.notesAr}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-sm">
                    <span className="text-[#d4af37]">{"★".repeat(5)}</span>
                    <span className="text-[12px] font-bold text-stone-300">{p.rating.toFixed(1)}</span>
                    <span className="text-[11px] text-stone-500">({p.reviewsCount} تقييم)</span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    {BOTTLE_SIZES.map((s) => (
                      <button
                        key={s.key}
                        onClick={() => setSize(p.slug, s.key)}
                        className={`rounded-lg border px-3 py-1.5 text-[12px] font-bold transition-all duration-300 ${
                          s.key === size ? "tab-active" : "border-[#d4af37]/25 text-stone-300 hover:border-[#d4af37]/60"
                        }`}
                      >
                        {s.shortAr} • {s.price}
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#d4af37]/12 pt-4">
                    <p className="gold-text font-display text-2xl font-bold">{formatDZD(price)}</p>
                    <div className="flex gap-2">
                      <button onClick={() => addToCart(p, size)} className="btn-outline-gold rounded-xl px-4 py-2.5 text-[13px] font-bold">
                        + سلة
                      </button>
                      <button onClick={() => setQuickOrder({ perfume: p, size })} className="btn-gold rounded-xl px-5 py-2.5 text-[13px]">
                        اطلب الآن
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
