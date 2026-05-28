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
  metadataBase: new URL("https://ai-retention-landing.vercel.app"),
  title: {
    default: "RetainAI | AI-платформа удержания клиентов",
    template: "%s | RetainAI",
  },
  description:
    "Enterprise AI CRM для прогнозирования оттока, сценариев продления и удержания B2B SaaS-клиентов.",
  keywords: [
    "AI удержание клиентов",
    "предиктивная CRM",
    "SaaS retention",
    "прогноз оттока",
    "customer success AI",
  ],
  authors: [{ name: "RetainAI" }],
  creator: "RetainAI",
  publisher: "RetainAI",
  applicationName: "RetainAI",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "RetainAI | Отток под контролем",
    description:
      "AI-платформа для B2B SaaS-команд: прогноз оттока, retention-сценарии и измеримый вклад в ARR.",
    url: "/",
    siteName: "RetainAI",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "RetainAI - AI CRM удержания клиентов",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RetainAI | Отток под контролем",
    description:
      "Enterprise AI CRM для прогнозирования оттока и удержания B2B SaaS-клиентов.",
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
