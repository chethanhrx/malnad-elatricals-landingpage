import type { Metadata, Viewport } from "next";
import { Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileStickyCTA from "@/components/layout/MobileStickyCTA";
import { siteConfig } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#111315" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${siteConfig.brandName} | Electrical, Solar, Borewell & Plumbing in Thirthahalli`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Residential house wiring, three phase panels, rooftop solar arrays, borewell submersible motors, and pressurized plumbing across Garthikere and Thirthahalli.",
  keywords: [
    "Malnad Electricals",
    "Garthikere",
    "Thirthahalli",
    "Shivamogga",
    "house electrical wiring",
    "rooftop solar installation",
    "borewell motor service",
    "motor rewinding",
    "plumbing Thirthahalli",
  ],
  openGraph: {
    type: "website",
    title: `${siteConfig.brandName}: Home Infrastructure Engineering in Thirthahalli`,
    description:
      "Electrical panels, solar integration, submersible borewell service, and residential plumbing by a seven member technical crew in Garthikere.",
    images: ["/images/malnad-residence.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName}: Electrical, Solar, Borewell & Plumbing`,
    description:
      "Complete residential power and water engineering in Garthikere and Thirthahalli, Karnataka.",
    images: ["/images/malnad-residence.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#111315]">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" className="flex-1">
          {children}
        </div>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}
