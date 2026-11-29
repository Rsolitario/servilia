import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import ExitOffer from "@/components/ExitOffer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Servilia — Limpieza Profesional en Vilassar de Mar',
  description: 'Limpieza profesional en Vilassar de Mar (Maresme) y Barcelona: oficinas, comunidades, locales, garajes, viviendas, alfombras, apartamentos turísticos, fachadas y servicios puntuales. Precios claros y presupuesto sin compromiso.',
  keywords: [
    'limpieza profesional',
    'empresa de limpieza',
    'limpieza de oficinas y despachos',
    'limpieza comunidades de vecinos',
    'limpieza de garajes comunitarios',
    'limpieza de local comercial',
    'limpieza fin de obra',
    'limpieza de cristales y ventanas',
    'limpieza puntual barcelona',
    'limpieza vilassar de mar',
    'limpieza maresme',
    'limpieza de hogar',
    'limpieza de alfombras',
    'limpieza para airbnb',
    'limpieza de fachadas',
    'limpieza fin de alquiler',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieConsent />
        <ExitOffer />
      </body>
    </html>
  );
}
