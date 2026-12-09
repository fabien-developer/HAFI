
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hafi.rw"),
  title: {
    default: "HAFI | Your Everyday Life Platform",
    template: "%s | HAFI",
  },
  description:
    "Discover trusted housing and restaurants around Musanze with HAFI. Find the places you need for everyday student life.",
  applicationName: "HAFI",
  keywords: [
    "HAFI",
    "housing in Musanze",
    "restaurants in Musanze",
    "student life Rwanda",
    "student accommodation Rwanda",
  ],
  openGraph: {
    title: "HAFI | Your Everyday Life Platform",
    description:
      "Discover trusted housing and restaurants around Musanze, Rwanda.",
    siteName: "HAFI",
    locale: "en_RW",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
