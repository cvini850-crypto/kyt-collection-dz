"use client";

import { useEffect, useMemo, useState } from "react";
import { BOTTLE_SIZES, formatDZD, priceOf, sizeLabelOf, type SizeKey } from "@/data/perfumes";
import { useShop } from "@/lib/store";
import { WILAYAS } from "@/lib/wilayas";

type Mode = "quick" | "checkout";

export default function OrderModal() {
  const {
    quickOrder, setQuickOrder, checkoutOpen, setCheckoutOpen,
    cart, cartTotal, clearCart, notify,
  } = useShop();

  const mode: Mode | null = quickOrder ? "quick" : checkoutOpen ? "checkout" : null;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("سطيف");
  const [commune, setCommune] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [qty, setQtyLocal] = useState(1);
  const [size, setSize] = useState<SizeKey>("medium");
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [successOrderId, setSuccessOrderId] = useState<number | null>(null);

  // sync size when quick order opens
  useEffect(() => {
    if (quickOrder) {
      setSize(quickOrder.size);
      setQtyLocal(1);
      setSuccessOrderId(null);
      setErrors([]);
    }
    if (checkoutOpen) {
      setSuccessOrderId(null);
      setErrors([]);
    }
  }, [quickOrder, checkoutOpen]);

  const items = useMemo(() => {
    if (mode === "quick" && quickOrder) {
      return [{
        productSlug: quickOrder.perfume.slug,
        productName: `${quickOrder.perfume.nameAr} (${quickOrder.perfume.nameLatin})`,
        sizeLabel: sizeLabelOf(size),
        unitPrice: priceOf(size),
        quantity: qty,
        subtotal: priceOf(size) * qty,
      }];
    }
    return cart.map((i) => ({
      productSlug: i.perfume.slug,
      productName: `${i.perfume.nameAr} (${i.perfume.nameLatin})`,
      sizeLabel: sizeLabelOf(i.size),
      unitPrice: priceOf(i.size),
      quantity: i.qty,
      subtotal: priceOf(i.size) * i.qty,
    }));
  }, [mode, quickOrder, size, qty, cart]);

  const total = useMemo(
    () => items.reduce((a, i) => a + i.subtotal, 0),
    [items]
  );

  if (!mode) return null;

  const close = () => {
    setQuickOrder(null);
    setCheckoutOpen(false);
    setSuccessOrderId(null);
  };

  const validate = (): boolean => {
    const errs: string[] = [];
    if (name.trim().length < 3) errs.push("يرجى إدخال الاسم الكامل (3 أحرف على الأقل).");
    const digits = phone.replace(/[\s-]/g, "");
    if (!/^(05|06|07)\d{8}$/.test(digits)) errs.push("يرجى إدخال رقم هاتف جزائري صحيح (10 أرقام يبدأ بـ 05/06/07).");
    if (!wilaya) errs.push("يرجى اختيار الولاية.");
    if (commune.trim().length < 2) errs.push("يرجى إدخال البلدية.");
    if (items.length === 0) errs.push("السلة فارغة — أضف عطراً أولاً.");
    setErrors(errs);
    return errs.length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          phone: phone.replace(/[\s-]/g, ""),
          wilaya,
          commune: commune.trim(),
          address: address.trim(),
          notes: notes.trim(),
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "فشل إرسال الطلب");
      setSuccessOrderId(data.orderId);
      clearCart();
      notify("تم استلام طلبك بنجاح! سنتصل بك قريباً للتأكيد.");
    } catch (e) {
      setErrors([e instanceof Error ? e.message : "حدث خطأ — حاول مجدداً."]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={close} />
      <div className="animate-pop-in relative max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-[28px] border border-[#d4af37]/25 bg-[#0e0e0e] shadow-[0_40px_100px_-20px_rgba(0,0,0,1)] sm:rounded-[28px]">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-[#d4af37]/15 bg-[#0e0e0e]/95 px-6 py-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-50">
                {mode === "quick" ? "طلب سريع" : "تأكيد الطلب"}
              </h3>
              <p className="mt-0.5 text-[13px] text-stone-500">الدفع عند الاستلام • توصيل لجميع الولايات</p>
            </div>
            <button onClick={close} className="grid h-10 w-10 place-items-center rounded-full border border-[#d4af37]/30 text-stone-300 transition hover:bg-[#d4af37]/10" aria-label="إغلاق">✕</button>
          </div>
          <div className="gold-hairline mt-4" />
        </div>

        {successOrderId ? (
          /* ── Success ── */
          <div className="px-6 py-12 text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-green-400/40 bg-green-500/10 text-4xl">✓</span>
            <h4 className="font-display mt-5 text-3xl font-bold text-stone-50">شكراً لك، {name.split(" ")[0]}!</h4>
            <p className="mx-auto mt-3 max-w-md leading-8 text-stone-400">
              تم استلام طلبك بنجاح برقم <span className="font-bold text-[#f1df9a]">#{successOrderId}</span>.
              سيتصل بك فريق <span className="font-bold text-[#f1df9a]">KYT COLLECTION</span> قريباً لتأكيد الطلب قبل الشحن.
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#d4af37]/20 bg-[#d4af37]/5 p-4 text-[13px] leading-7 text-stone-300">
              <p>المجموع: <span className="gold-text-static font-bold">{formatDZD(total)}</span> — الدفع عند الاستلام</p>
              <p className="text-stone-500">التوصيل إلى: {commune}، {wilaya}</p>
            </div>
            <button onClick={close} className="btn-gold mt-7 rounded-full px-10 py-3.5 text-[15px]">متابعة التسوق</button>
          </div>
        ) : (
          <div className="px-6 py-6">
            {/* ── Selected perfume summary ── */}
            <div className="rounded-2xl border border-[#d4af37]/20 bg-gradient-to-l from-[#d4af37]/8 to-transparent p-4">
              <p className="mb-3 text-[12px] font-bold uppercase tracking-wider text-[#d4af37]">العطر والحجم المختار</p>
              {mode === "quick" && quickOrder ? (
                <div className="flex gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={quickOrder.perfume.image} alt={quickOrder.perfume.nameAr} className="h-24 w-20 rounded-xl border border-[#d4af37]/20 object-cover" />
                  <div className="flex-1">
                    <p className="text-[15px] font-bold text-stone-100">{quickOrder.perfume.nameAr}</p>
                    <p className="font-latin text-[11px] uppercase text-stone-500">{quickOrder.perfume.nameLatin}</p>
                    {/* size switch inside modal */}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BOTTLE_SIZES.map((s) => (
                        <button
                          key={s.key}
                          onClick={() => setSize(s.key)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${s.key === size ? "tab-active" : "border-[#d4af37]/25 text-stone-300 hover:border-[#d4af37]/60"}`}
                        >
                          {s.labelAr} • {s.price} دج
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center gap-2 rounded-full border border-[#d4af37]/20 px-2 py-0.5">
                        <button onClick={() => setQtyLocal(Math.max(1, qty - 1))} className="grid h-6 w-6 place-items-center rounded-full text-stone-300 hover:bg-[#d4af37]/20">−</button>
                        <span className="min-w-5 text-center text-[13px] font-bold">{qty}</span>
                        <button onClick={() => setQtyLocal(Math.min(10, qty + 1))} className="grid h-6 w-6 place-items-center rounded-full text-stone-300 hover:bg-[#d4af37]/20">+</button>
                      </div>
                      <p className="gold-text-static text-lg font-bold">{formatDZD(priceOf(size) * qty)}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <ul className="max-h-40 space-y-2 overflow-y-auto">
                  {items.map((it, i) => (
                    <li key={i} className="flex items-center justify-between gap-2 rounded-xl bg-black/30 px-3 py-2 text-[13px]">
                      <span className="text-stone-200">{it.productName} <span className="text-stone-500">• {it.sizeLabel} × {it.quantity}</span></span>
                      <span className="shrink-0 font-bold text-[#f1df9a]">{formatDZD(it.subtotal)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* ── Form ── */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">الاسم الكامل *</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: محمد بن أحمد" className="lux-input w-full rounded-xl px-4 py-3 text-[14px]" />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">رقم الهاتف *</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05 / 06 / 07 ××××××××" inputMode="tel" dir="ltr" className="lux-input w-full rounded-xl px-4 py-3 text-left text-[14px]" />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">الولاية *</label>
                <select value={wilaya} onChange={(e) => setWilaya(e.target.value)} className="lux-input w-full rounded-xl px-4 py-3 text-[14px]">
                  {WILAYAS.map((w) => (
                    <option key={w.code} value={w.name}>{w.code} — {w.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">البلدية *</label>
                <input value={commune} onChange={(e) => setCommune(e.target.value)} placeholder="مثال: العلمة" className="lux-input w-full rounded-xl px-4 py-3 text-[14px]" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">العنوان (اختياري)</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="الحي، الشارع، أقرب نقطة معروفة…" className="lux-input w-full rounded-xl px-4 py-3 text-[14px]" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[13px] font-bold text-stone-300">ملاحظات (اختياري)</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="أي تفاصيل إضافية عن طلبك…" className="lux-input w-full resize-none rounded-xl px-4 py-3 text-[14px]" />
              </div>
            </div>

            {errors.length > 0 && (
              <div className="animate-fade-up mt-4 rounded-2xl border border-red-500/30 bg-red-500/8 p-4">
                {errors.map((e) => (
                  <p key={e} className="text-[13px] leading-7 text-red-300">• {e}</p>
                ))}
              </div>
            )}

            {/* Total + submit */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#d4af37]/20 bg-black/40 px-5 py-4">
              <span className="text-[14px] text-stone-400">المجموع الإجمالي</span>
              <span className="gold-text font-display text-3xl font-bold">{formatDZD(total)}</span>
            </div>
            <p className="mt-2 text-center text-[12px] text-stone-500">+ تكاليف التوصيل حسب الولاية — تُدفع نقداً عند الاستلام</p>
            <button
              onClick={submit}
              disabled={sending}
              className="btn-gold mt-4 w-full rounded-2xl py-4 text-[16px] disabled:cursor-wait disabled:opacity-60"
            >
              {sending ? "جارٍ إرسال الطلب…" : `تأكيد الطلب — ${formatDZD(total)}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
