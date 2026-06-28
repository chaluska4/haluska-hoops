import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: "Haluska Hoops | Elite Basketball & Sports Performance Training in NJ",
  description: "Professional basketball training, strength training, and sports performance coaching in Central New Jersey. Helping athletes develop elite skills, athleticism, and confidence. Proud partner of 22 Fitness.",
  keywords: ["basketball training", "sports performance", "New Jersey", "Matawan", "strength training", "speed training", "agility", "basketball coach", "youth sports"],
  authors: [{ name: "Colin Haluska" }],
  openGraph: {
    title: "Haluska Hoops | Elite Basketball Training",
    description: "Professional basketball and sports performance training in Central New Jersey",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
