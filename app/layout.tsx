import type { Metadata, Viewport } from "next";
import "./globals.css";
import { RegisterSW } from "@/components/register-sw";
import { BottomTabBar } from "@/components/bottom-tab-bar";

export const metadata: Metadata = {
  metadataBase: new URL("https://hafi-opal.vercel.app"),
  title: {
    default: "HAFI - Your City. Your Everyday.",
    template: "%s | HAFI",
  },
  description: "Find your next home, discover amazing restaurants, and explore everyday possibilities in Musanze, Rwanda.",
  manifest: "/manifest.json",
  keywords: ["HAFI", "Musanze", "Rwanda", "housing", "restaurants", "apartments", "rent", "real estate"],
  openGraph: {
    title: "HAFI - Your City. Your Everyday.",
    description: "Life is easier when everything is closer. Starting in Musanze, Rwanda.",
    url: "https://hafi-opal.vercel.app",
    siteName: "HAFI",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "HAFI - Housing and Restaurants in Musanze",
      },
    ],
    locale: "rw_RW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HAFI - Your City. Your Everyday.",
    description: "Life is easier when everything is closer. Starting in Musanze, Rwanda.",
    images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"],
  },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#2457FF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="rw">
      <body className="bg-[#F3F6FF] text-[#101B3F] antialiased">
        <RegisterSW />
        <BottomTabBar />
        {children}
      </body>
    </html>
  );
}
