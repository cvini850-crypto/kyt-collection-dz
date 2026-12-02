"use client";

import { useEffect, useState } from "react";
import { useShop } from "@/lib/store";

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#catalog", label: "تشكيلة العطور" },
  { href: "#bestsellers", label: "الأكثر مبيعاً" },
  { href: "#location", label: "موقعنا في سطيف" },
];

export default function Navbar() {
  const { cartCount, setCartOpen, query, setQuery, setSearchOpen, searchOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (cartCount === 0) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 450);
    return () => clearTimeout(t);
  }, [cartCount]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ── Announcement bar ── */}
      <div className="relative overflow-hidden bg-gradient-to-l from-[#1a1405] via-[#2a2008] to-[#1a1405] border-b border-[#d4af37]/25">
        <div className="pointer-events-none absolute inset-0 opacity-40 bg-[repeating-linear-gradient(100deg,transparent_0_14px,rgba(212,175,55,0.08)_14px_15px)]" />
        <p className="relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[12px] font-medium text-[#f1df9a] sm:text-[13px]">
          <svg className="h-4 w-4 shrink-0 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
            <circle cx="7" cy="18.5" r="1.6" /><circle cx="17.5" cy="18.5" r="1.6" />
          </svg>
          <span>توصيل متوفر لجميع الولايات <span className="mx-1 text-[#d4af37]">|</span> الدفع عند الاستلام - ولاية سطيف، الجزائر</span>
        </p>
      </div>

      {/* ── Main nav ── */}
      <nav
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-[#090909]/92 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.9)] backdrop-blur-xl border-b border-[#d4af37]/15"
            : "bg-gradient-to-b from-black/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3">
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full gold-surface shadow-[0_0_25px_-5px_rgba(212,175,55,0.7)] transition-transform duration-500 group-hover:rotate-[15deg]">
              <span className="font-latin text-lg font-bold text-black">K</span>
              <span className="absolute inset-0 rounded-full border border-white/30" />
            </span>
            <span className="leading-tight">
              <span className="gold-text font-latin block text-lg font-bold sm:text-xl">KYT COLLECTION</span>
              <span className="block text-[11px] font-medium tracking-wide text-stone-400">عطور عالمية فاخرة • سطيف</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative py-2 text-[15px] font-medium text-stone-200 transition-colors duration-300 hover:text-[#f1df9a]"
              >
                {l.label}
                <span className="absolute -bottom-0.5 right-0 h-[1.5px] w-0 bg-gradient-to-l from-[#d4af37] to-transparent transition-all duration-400 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Search + cart */}
          <div className="flex items-center gap-2">
            {/* Desktop search */}
            <div className="relative hidden md:block">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                placeholder="ابحث عن عطر… سوفاج، شانيل…"
                className="lux-input w-52 rounded-full py-2.5 pe-10 ps-4 text-sm transition-all duration-300 focus:w-64"
              />
              <svg className="pointer-events-none absolute end-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#d4af37]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </div>

            {/* Mobile search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#d4af37]/25 text-[#f1df9a] transition hover:border-[#d4af37]/60 hover:bg-[#d4af37]/10 md:hidden"
              aria-label="بحث"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className={`btn-gold relative grid h-10 w-10 place-items-center rounded-full ${bump ? "scale-125" : ""} transition-transform`}
              aria-label="سلة التسوق"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
                <circle cx="9.5" cy="20.5" r="1.3" /><circle cx="17" cy="20.5" r="1.3" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -left-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#7f1d1d] px-1 text-[11px] font-bold text-white shadow-lg ring-2 ring-[#090909]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#d4af37]/25 text-[#f1df9a] transition hover:border-[#d4af37]/60 lg:hidden"
              aria-label="القائمة"
            >
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <div className="border-t border-[#d4af37]/10 px-4 py-3 md:hidden animate-fade-up">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن عطر…"
                autoFocus
                className="lux-input w-full rounded-full py-2.5 pe-10 ps-4 text-sm"
              />
              <svg className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-[#d4af37]/10 bg-[#0c0c0c]/97 px-4 py-4 backdrop-blur-xl lg:hidden animate-fade-up">
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-stone-200 transition hover:bg-[#d4af37]/10 hover:text-[#f1df9a]"
                >
                  {l.label}
                </a>
              ))}
              <a href="#catalog" onClick={() => setMenuOpen(false)} className="btn-gold mt-2 rounded-xl px-4 py-3 text-center text-[15px]">
                اكتشف التشكيلة
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
