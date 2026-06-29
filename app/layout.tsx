import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Ephesis } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"

/* —— Fontes —————————————————————————————————————————————————————— */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ephesis = Ephesis({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ephesis",
  display: "swap",
});

/* —— SEO / Metadados (pt-BR) ————————————————————————————————————— */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role} em ${siteConfig.location.region}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "dentista Maringá",
    "cirurgiã-dentista",
    "clareamento dental",
    "facetas",
    "lentes de contato dental",
    "odontologia estética",
    "Andrea Ballejo",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/about-portrait.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.role} em ${siteConfig.location.region}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    images: ["/images/about-portrait.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F3ED",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${manrope.variable} ${ephesis.variable}`}
    >
      <body className="antialiased">
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
