import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Poppins, Raleway } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { FloatingContact, Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/motion";
import { Providers } from "@/components/Providers";
import { TrackBot } from "@/components/TrackBot";
import { site } from "@/lib/site";

const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SYSTEM REDGPS · Rastreo satelital y gestión de flotas en Colombia", template: "%s · SYSTEM REDGPS" },
  description:
    "Rastreo satelital GPS, monitoreo de flotas, videotelemática, control de combustible y cumplimiento PESV. Empresa santandereana con soporte 24/7.",
  applicationName: site.name,
  keywords: ["rastreo satelital", "GPS Colombia", "gestión de flotas", "videotelemática", "PESV", "RNDC", "control de combustible", "Girón", "Santander"],
  openGraph: { type: "website", locale: "es_CO", siteName: site.name, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "SYSTEM RedGPS" }] },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0c1014", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" data-scroll-behavior="smooth" className={`${raleway.variable} ${poppins.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <ScrollProgress />
          <Header />
          <main id="contenido">{children}</main>
          <Footer />
          <FloatingContact />
          <TrackBot />
        </Providers>
      </body>
    </html>
  );
}
