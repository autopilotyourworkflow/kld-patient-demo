import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { ConceptBanner } from "@/components/site/ConceptBanner";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Total Pain Solution — KLD Spine & Joint Care (concept demo)",
  description:
    "A patient-experience concept for an endoscopic spine & orthopedic clinic: book a consultation, track recovery, and manage care. Designed & built by Chanon (Beam) Poovaviranon.",
  applicationName: "Total Pain Solution",
  authors: [{ name: "Chanon Poovaviranon" }],
};

export const viewport: Viewport = {
  themeColor: "#0d8276",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={`${hanken.variable} ${notoThai.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <LangProvider>
          <ConceptBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
