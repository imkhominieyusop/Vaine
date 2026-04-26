import type { Metadata } from "next";
import { Toaster } from "sonner";

import "./globals.css";

import { siteConfig } from "@/lib/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.businessName} | ${siteConfig.appName}`,
    template: `%s | ${siteConfig.businessName}`
  },
  description:
    "Production-ready clinic website and management platform for VAINE AESTHETICS & SPA in Pagadian City, covering booking, leads, treatment records, POS, and clinic operations.",
  keywords: [
    "VAINE AESTHETICS & SPA",
    "Vaine Aesthetics & Spa",
    "aesthetic clinic Pagadian City",
    "spa booking website",
    "clinic management system"
  ],

  // 👇 ADD THIS PART
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
