import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/lib/site";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Muebles Angulo | Mobiliario y decoración en Barbastro",
    template: "%s | Muebles Angulo",
  },
  description:
    "Muebles y decoración para el hogar en Barbastro, Huesca. Descubre nuestras colecciones y proyectos.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    title: "Muebles Angulo | Mobiliario y decoración en Barbastro",
    description:
      "Muebles y decoración para el hogar en Barbastro, Huesca. Descubre nuestras colecciones y proyectos.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Muebles Angulo, Barbastro" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  // Contenido de demostración: NO indexar hasta tener datos reales (Fase 9).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${lora.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        {/* Sin JavaScript, las animaciones de aparición no deben dejar el contenido invisible. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <SiteChrome header={<Header />} footer={<Footer />} banner={<CookieBanner />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
