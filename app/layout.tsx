import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAFI - Your City. Your Everyday.",
  description: "Find your next home, discover amazing restaurants.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F3F6FF] text-[#101B3F] antialiased">{children}</body>
    </html>
  );
}