import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/config/site";
import "./globals.css";

/** Фирменные шрифты из брендбука: Helvetica — рабочий, TD Mars — акцентный. */
const helvetica = localFont({
  src: [
    { path: "./fonts/helvetica-light.otf", weight: "300 400", style: "normal" },
    { path: "./fonts/helvetica-medium.otf", weight: "500 700", style: "normal" },
  ],
  variable: "--font-helvetica",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const tdMars = localFont({
  src: "./fonts/td-mars.otf",
  weight: "400",
  variable: "--font-td-mars",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const title = `${site.name} — запуск кофейни с нуля`;
const description = site.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description,
  applicationName: site.name,
  keywords: [
    "запуск кофейни",
    "кофейный бизнес",
    "обучение открытию кофейни",
    "кофейня с нуля",
    site.name,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — запуск кофейни с нуля`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#f1ec8a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${helvetica.variable} ${tdMars.variable}`}>
      <body className="min-h-svh bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
        >
          К содержанию
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
