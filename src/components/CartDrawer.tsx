"use client";

import { BOTTLE_SIZES, formatDZD, priceOf } from "@/data/perfumes";
import { useShop } from "@/lib/store";

export default function CartDrawer() {
  const {
    cart, cartOpen, setCartOpen, setQty, removeFromCart,
    cartTotal, cartCount, setCheckoutOpen, clearCart,
  } = useShop();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
      {/* In RTL the drawer slides from the left (end side) */}
      <aside className="animate-drawer-in absolute bottom-0 left-0 top-0 flex w-full max-w-md flex-col border-r border-[#d4af37]/20 bg-[#0d0d0d] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d4af37]/15 px-6 py-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-stone-50">سلة التسوق</h3>
            <p className="text-[12px] text-stone-500">{cartCount} منتج في السلة</p>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#d4af37]/30 text-stone-300 transition hover:bg-[#d4af37]/10 hover:text-[#f1df9a]"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full border border-[#d4af37]/20 bg-[#d4af37]/5 text-3xl">🛍️</span>
              <p className="font-display text-2xl font-bold text-stone-200">سلتك فارغة</p>
              <p className="max-w-[260px] text-[13px] leading-7 text-stone-500">اكتشف تشكيلتنا الفاخرة واختر عطرك المفضل — التوصيل لجميع الولايات.</p>
              <button onClick={() => setCartOpen(false)} className="btn-gold mt-2 rounded-full px-7 py-3 text-[14px]">
                <a href="#catalog">تصفح العطور</a>
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li key={item.key} className="animate-fade-up rounded-2xl border border-[#d4af37]/15 bg-white/[0.03] p-3">
                  <div className="flex gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.perfume.image} alt={item.perfume.nameAr} className="h-20 w-16 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="truncate text-[14px] font-bold text-stone-100">{item.perfume.nameAr}</p>
                          <p className="font-latin text-[10px] uppercase text-stone-500">{item.perfume.nameLatin}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.key)} className="text-stone-500 transition hover:text-red-400" aria-label="حذف">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h10l1-13" /></svg>
                        </button>
                      </div>
                      {/* Size badge */}
                      <div className="mt-2 flex gap-1.5">
                        <span className="rounded-lg bg-[#d4af37]/12 px-2.5 py-1 text-[11px] font-bold text-[#f1df9a]">
                          {BOTTLE_SIZES.find((s) => s.key === item.size)?.labelAr} • {priceOf(item.size)} دج
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-full border border-[#d4af37]/20 px-1.5 py-1">
                          <button onClick={() => setQty(item.key, item.qty - 1)} className="grid h-6 w-6 place-items-center rounded-full text-stone-300 transition hover:bg-[#d4af37]/20">−</button>
                          <span className="min-w-5 text-center text-[13px] font-bold text-stone-100">{item.qty}</span>
                          <button onClick={() => setQty(item.key, item.qty + 1)} className="grid h-6 w-6 place-items-center rounded-full text-stone-300 transition hover:bg-[#d4af37]/20">+</button>
                        </div>
                        <p className="gold-text-static text-[15px] font-bold">{formatDZD(priceOf(item.size) * item.qty)}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#d4af37]/15 bg-[#0a0a0a] px-6 py-5">
            <div className="flex items-center justify-between text-[14px] text-stone-400">
              <span>المجموع الفرعي</span>
              <span className="font-bold text-stone-200">{formatDZD(cartTotal)}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[13px] text-stone-500">
              <span>التوصيل</span>
              <span>يُحسب حسب الولاية — الدفع عند الاستلام</span>
            </div>
            <div className="gold-hairline my-3" />
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-bold text-stone-200">المجموع</span>
              <span className="gold-text font-display text-3xl font-bold">{formatDZD(cartTotal)}</span>
            </div>
            <button
              onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
              className="btn-gold mt-4 w-full rounded-2xl py-4 text-[15px]"
            >
              تأكيد الطلب — الدفع عند الاستلام
            </button>
            <button onClick={clearCart} className="mt-2 w-full py-2 text-[12px] text-stone-500 transition hover:text-red-400">
              إفراغ السلة
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
