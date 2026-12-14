import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/portfolio";
import { LanguageProvider } from "@/components/LanguageProvider";
import { DEFAULT_LANG } from "@/data/translations";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} - Portofolio`,
  description: profile.tagline[DEFAULT_LANG],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={DEFAULT_LANG} className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <LanguageProvider>
        <div aria-hidden className="bg-grid pointer-events-none fixed inset-0 -z-10" />

        <Navbar />

        {/* Area antara navbar dan footer */}
        <div className="relative flex-1">
          {/* Tulisan vertikal: sticky, hanya hidup di dalam area ini */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-6 -z-10 hidden select-none lg:block"
          >
            <div className="sticky top-[4.8rem] flex h-[calc(100vh-4.8rem)] items-center">
              <span className="rotate-180 bg-gradient-to-b from-accent/60 via-accent/30 to-transparent bg-clip-text font-mono text-[9vh] font-bold uppercase leading-none tracking-[0.3em] text-transparent [writing-mode:vertical-rl]">
                Portofolio
              </span>
            </div>
          </div>

          <main className="page-container py-16 sm:py-24">
            {children}
          </main>
        </div>

        <Footer />
      </LanguageProvider>
      </body>
    </html>
  );
}