import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LN Studio — Yayınlanan Projeler & İndirme Merkezi",
  description:
    "Geliştirilen web platformları, Android APK uygulamaları ve Windows masaüstü araçlarının tek merkezden erişim ve indirme vitrini.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${newsreader.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-[#F7F5F0] font-sans text-zinc-900 antialiased selection:bg-amber-200/70 selection:text-zinc-900">
        {children}
      </body>
    </html>
  );
}
