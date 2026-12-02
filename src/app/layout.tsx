import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "KYT COLLECTION | عطور عالمية فاخرة — سطيف، الجزائر",
  description:
    "KYT COLLECTION — أرقى العطور العالمية والنيش بتركيز عالٍ وثبات يدوم طويلاً. توصيل لجميع الولايات والدفع عند الاستلام. ولاية سطيف، الجزائر.",
  keywords: ["عطور", "KYT", "سطيف", "الجزائر", "عطور فاخرة", "ديور سوفاج", "شانيل"],
  openGraph: {
    title: "KYT COLLECTION — فن العطور العالمية الفاخرة",
    description: "أرقى العطور العالمية والنيش — متوفرة الآن في ولاية سطيف مع التوصيل لجميع الولايات.",
    locale: "ar_DZ",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Tajawal:wght@200;300;400;500;700;800;900&family=Marcellus&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#090909] text-stone-100 font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
