import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";

const display = localFont({
  src: [
    { path: "./fonts/Advercase-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Advercase-Italic.otf", weight: "400", style: "italic" },
    { path: "./fonts/Advercase-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Advercase-BoldItalic.otf", weight: "700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const sans = { variable: "" };

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.brand.domain}`),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    url: `https://${site.brand.domain}`,
    siteName: site.brand.name,
    images: [{ url: site.meta.ogImage, width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
    images: [site.meta.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
