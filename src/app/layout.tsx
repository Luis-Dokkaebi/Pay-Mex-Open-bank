import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Pay-Mex-Open-bank · Paymex × Openbank",
  description:
    "Propuesta conceptual de Paymex: 13 startups modulares sobre una arquitectura compartida de inteligencia, control y automatización para la banca digital. Datos de demostración.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b2a5b", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>
        <a className="skip" href="#main">
          Saltar al contenido
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
