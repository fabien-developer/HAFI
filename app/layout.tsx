import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAFI - Your City. Your Everyday.",
  description: "Find your next home, discover amazing restaurants, and explore everyday possibilities all in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}