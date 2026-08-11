import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: "Accurest | Business Management Software", template: `%s | ${brand.name}` },
  description: "Manage sales, purchase, inventory, GST billing, accounts, HR and business reports with Accurest Business Management Software.",
  applicationName: brand.name,
  openGraph: { title: "Accurest | Business Management Software", description: "Manage sales, purchase, inventory, GST billing, accounts, HR and business reports with Accurest Business Management Software.", url: brand.siteUrl, siteName: brand.name, type: "website" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111a35" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={manrope.variable}><body>{children}</body></html>;
}
