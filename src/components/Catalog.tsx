"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PERFUMES, type CategoryKey } from "@/data/perfumes";
import { useShop } from "@/lib/store";
import ProductCard from "./ProductCard";

export default function Catalog() {
  const [cat, setCat] = useState<CategoryKey>("all");
  const { query, setQuery } = useShop();

  const list = useMemo(() => {
    const q = query.trim();
    return PERFUMES.filter((p) => {
      const matchCat = cat === "all" || p.categories.includes(cat);
      if (!matchCat) return false;
      if (!q) return true;
      const hay = `${p.nameAr} ${p.nameLatin} ${p.notesAr} ${p.tagAr}`.toLowerCase();
      return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
    });
  }, [cat, query]);

  const counts = useMemo(() => {
    const c: Record<CategoryKey, number> = { all: PERFUMES.length, men: 0, women: 0, niche: 0 };
    for (const p of PERFUMES) for (const k of p.categories) c[k]++;
    return c;
  }, []);

  return (
    <section id="catalog" className="relative mx-auto max-w-7xl scroll-mt-32 px-4 py-20 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="reveal mx-auto max-w-3xl text-center">
        <p className="font-latin text-[12px] uppercase tracking-[0.3em] text-[#d4af37]">Collection Privée</p>
        <h2 className="font-display mt-3 text-4xl font-bold text-stone-50 sm:text-5xl">
          تشكيلة <span className="gold-text">العطور</span>
        </h2>
        <div className="gold-hairline mx-auto mt-5 w-40" />
        <p className="mt-5 leading-8 text-stone-400">
          14 عطراً عالمياً مختاراً بعناية — من الأيقونات الفرنسية إلى تحف النيش النادرة.
          اختر حجمك المفضل: <span className="font-bold text-[#f1df9a]">صغير 250 دج • متوسط 300 دج • كبير 1000 دج</span>
        </p>
      </div>

      {/* Filter tabs */}
      <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-3">
        {CATEGORIES.map((c) => {
          const active = cat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`group rounded-full border px-6 py-3 text-[14px] font-bold transition-all duration-300 ${
                active
                  ? "tab-active"
                  : "border-[#d4af37]/25 bg-white/[0.02] text-stone-300 hover:border-[#d4af37]/60 hover:text-[#f1df9a] hover:bg-[#d4af37]/8"
              }`}
            >
              {c.labelAr}
              <span className={`ms-2 rounded-full px-2 py-0.5 text-[11px] ${active ? "bg-black/20 text-black" : "bg-[#d4af37]/12 text-[#d4af37]"}`}>
                {counts[c.key]}
              </span>
              <span className={`block text-[10px] font-medium ${active ? "text-black/60" : "text-stone-500"}`}>{c.subFr}</span>
            </button>
          );
        })}
      </div>

      {/* Search status */}
      {query.trim() && (
        <div className="animate-fade-up mx-auto mt-6 flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-[#d4af37]/5 px-5 py-3">
          <p className="text-sm text-stone-300">
            نتائج البحث عن «<span className="font-bold text-[#f1df9a]">{query}</span>»: {list.length} عطر
          </p>
          <button onClick={() => setQuery("")} className="text-[13px] font-bold text-[#d4af37] transition hover:text-[#f1df9a]">
            مسح ✕
          </button>
        </div>
      )}

      {/* Grid */}
      {list.length > 0 ? (
        <div key={cat + query} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.slug} perfume={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="animate-fade-up mx-auto mt-10 max-w-md rounded-3xl border border-[#d4af37]/20 bg-white/[0.02] p-10 text-center">
          <p className="font-display text-3xl text-[#d4af37]">لا توجد نتائج</p>
          <p className="mt-3 text-sm leading-7 text-stone-400">جرّب كلمة أخرى مثل «سوفاج» أو «فانيليا» أو تصفح جميع العطور.</p>
          <button onClick={() => { setQuery(""); setCat("all"); }} className="btn-gold mt-5 rounded-full px-6 py-3 text-sm">
            عرض كل العطور
          </button>
        </div>
      )}
    </section>
  );
}
