import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apex-detail.vercel.app"),
  title: {
    default: "Apex Detail | Премиальный детейлинг автомобилей",
    template: "%s | Apex Detail",
  },
  description:
    "Премиальная детейлинг-студия: полировка, керамическое покрытие, защитная плёнка, химчистка салона и антихром.",
  keywords: [
    "детейлинг Москва",
    "керамическое покрытие авто",
    "полировка кузова",
    "защитная пленка авто",
    "премиальный детейлинг",
  ],
  authors: [{ name: "Apex Detail" }],
  creator: "Apex Detail",
  publisher: "Apex Detail",
  applicationName: "Apex Detail",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Apex Detail | Идеальный блеск. Без компромиссов.",
    description:
      "Премиальная студия детейлинга и защиты автомобилей: керамика, PPF, полировка, химчистка и антихром.",
    url: "/",
    siteName: "Apex Detail",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Apex Detail - премиальная детейлинг студия автомобилей",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Detail | Премиальный детейлинг автомобилей",
    description:
      "Полировка, керамика, защитная плёнка и химчистка салона в luxury automotive стиле.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#020617",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-white">{children}</body>
    </html>
  );
}
