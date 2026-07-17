import type { Metadata } from "next";
import { Spectral, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AgendaProvider } from "@/components/AgendaModal";

const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RJD Abogados — Derecho de familia en Santiago",
  description:
    "Especialistas en divorcios, pensiones de alimentos, tuición y relación directa y regular. Derecho laboral, penal y bienes raíces. Santiago centro y oriente. Primera asesoría gratuita.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${spectral.variable} ${instrumentSans.variable}`}
    >
      <body>
        <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />
        <AgendaProvider>
          <div className="brandbar" aria-hidden="true" />
          <Header />
          {children}
          <Footer />
        </AgendaProvider>
      </body>
    </html>
  );
}
