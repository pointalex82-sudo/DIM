import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "DIM — Digital Influence Marketing",
    template: "%s | DIM",
  },
  description:
    "Digital Influence Marketing (DIM) — Web, Acquisition Ads, Systèmes de Vente & Coaching IA.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://digitalinfluencemarketing.com"
  ),
  icons: {
    icon: "/brand/logo-dim.jpg",
    apple: "/brand/logo-dim.jpg",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://digitalinfluencemarketing.com",
    title: "DIM — Digital Influence Marketing",
    description: "Web · Ads · Vente · Coaching IA",
    siteName: "DIM",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIM — Digital Influence Marketing",
    description: "Web · Ads · Vente · Coaching IA",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="bg-white">
      <body className="min-h-screen flex flex-col bg-white text-[#09090B] antialiased selection:bg-[#09090B] selection:text-white font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
