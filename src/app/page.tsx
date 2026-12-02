"use client";

import { useEffect } from "react";
import { ShopProvider, useShop } from "@/lib/store";
import { STORE } from "@/lib/wilayas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import BestSellers from "@/components/BestSellers";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import OrderModal from "@/components/OrderModal";
import { BrandMarquee, Craft, Features, Testimonials } from "@/components/Sections";

function RevealManager() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));
    };
    observeAll();
    // Re-scan when catalog filters change the DOM
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}

function Toast() {
  const { toast } = useShop();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 animate-toast-in">
      <div className="flex items-center gap-2.5 rounded-full border border-[#d4af37]/40 bg-[#0c0c0c]/95 px-6 py-3.5 shadow-[0_15px_50px_-10px_rgba(212,175,55,0.5)] backdrop-blur">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#d4af37] text-[13px] font-bold text-black">✓</span>
        <p className="whitespace-nowrap text-[13px] font-bold text-stone-100">{toast}</p>
      </div>
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={STORE.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="تواصل عبر واتساب"
      className="group fixed bottom-6 left-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white shadow-[0_12px_35px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/30 [animation-duration:2.5s]" />
      <svg className="relative h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.3-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.6l1 2.4c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.8-.1l2.1 1c.4.2.6.3.7.4 0 .2 0 .7-.2 1.1Z" />
      </svg>
      <span className="pointer-events-none absolute left-full ms-3 hidden whitespace-nowrap rounded-xl border border-[#d4af37]/30 bg-black/90 px-3 py-1.5 text-[12px] font-bold text-[#f1df9a] opacity-0 transition group-hover:opacity-100 sm:block">
        اطلب عبر واتساب
      </span>
    </a>
  );
}

export default function HomePage() {
  return (
    <ShopProvider>
      <RevealManager />
      <Navbar />
      <main className="min-h-screen w-full">
        <Hero />
        <BrandMarquee />
        <Features />
        <Catalog />
        <BestSellers />
        <Craft />
        <Testimonials />
        <Location />
      </main>
      <Footer />
      <CartDrawer />
      <OrderModal />
      <Toast />
      <FloatingWhatsApp />
    </ShopProvider>
  );
}
