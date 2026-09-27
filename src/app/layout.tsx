import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Malnad Electricals | Engineering & Craftsmanship",
  description:
    "We handle the systems that keep a home powered and running. Complete house electrical wiring, solar installation, borewell motor service, and plumbing in Thirthahalli, Karnataka.",
  keywords: "Malnad Electricals, Garthikere, Thirthahalli, Shivamogga, Karnataka, electrical services, house wiring, solar installation, motor service, borewell motor, water pump, plumbing",
};

import Navbar from "@/components/layout/Navbar";
import MobileStickyCTA from "@/components/layout/MobileStickyCTA";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Navbar />
        {children}
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
