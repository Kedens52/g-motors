import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactFab } from "@/components/layout/ContactFab";
import { MobileStickyCta } from "@/components/layout/MobileStickyCta";
import { AppProviders } from "@/components/providers/AppProviders";
import { LocalBusinessJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  ...createMetadata({
    title: "G-Motors — сервис BMW и магазин запчастей в Санкт-Петербурге",
    description: siteConfig.description,
    path: "/",
  }),
  icons: {
    icon: [{ url: "/images/brand/brand-mark.png", type: "image/png" }],
    apple: "/images/brand/brand-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${plex.variable} ${mono.variable} font-sans antialiased`}>
        <LocalBusinessJsonLd />
        <WebsiteJsonLd />
        <a href="#main-content" className="skip-link">
          Перейти к содержимому
        </a>
        <AppProviders>
          <Header />
          <main id="main-content" className="min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
            {children}
          </main>
          <Footer />
          <ContactFab />
          <MobileStickyCta />
        </AppProviders>
      </body>
    </html>
  );
}
