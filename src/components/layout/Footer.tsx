import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandMark } from "./BrandMark";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111315] text-[#F6F5F0]">
      {/* Row 1: Architectural Closing Action Band */}
      <div className="border-b border-white/12">
        <div className="site-wrap flex flex-col items-start justify-between gap-6 py-16 lg:flex-row lg:items-end lg:py-20">
          <div className="max-w-2xl">
            <p className="caption-mono mb-3 text-[#E57B2E]">
              GARTHIKERE &middot; THIRTHAHALLI
            </p>
            <h2 className="heading-3 text-[#F6F5F0]">
              Plan electrical, solar, borewell, or plumbing work with one local engineering crew.
            </h2>
          </div>
          <Link href={siteConfig.primaryAction.href} className="btn-dark shrink-0">
            <span>{siteConfig.primaryAction.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Row 2: Directory Columns */}
      <div className="site-wrap grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex min-h-[44px] items-center">
            <BrandMark inverse />
          </Link>
          <p className="body-small mt-4 max-w-sm text-[#B4B8BF]">
            {siteConfig.tagline} Built and maintained by a dedicated seven member team based in Garthikere.
          </p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="caption-mono mb-4 text-[#8A909B]">DISCIPLINES</h3>
          <ul className="space-y-2.5">
            {siteConfig.navigation.services.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#C2C6CE] transition-colors duration-150 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="caption-mono mb-4 text-[#8A909B]">PRACTICE</h3>
          <ul className="space-y-2.5">
            {siteConfig.navigation.company.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[36px] items-center text-sm text-[#C2C6CE] transition-colors duration-150 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="caption-mono mb-4 text-[#8A909B]">DISPATCH BASE</h3>
          <address className="not-italic text-sm leading-relaxed text-[#C2C6CE]">
            {siteConfig.location.base}, {siteConfig.location.taluk}
            <br />
            {siteConfig.location.district}, {siteConfig.location.state}
          </address>
          {siteConfig.contact.phoneDisplay && siteConfig.contact.phoneHref ? (
            <a
              href={siteConfig.contact.phoneHref}
              className="mt-3 inline-flex min-h-[36px] items-center font-mono text-sm text-[#E57B2E] hover:underline"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          ) : (
            <Link
              href="/contact"
              className="mt-3 inline-flex min-h-[36px] items-center text-sm font-medium text-[#E57B2E] hover:underline"
            >
              Request site inspection
            </Link>
          )}
        </div>
      </div>

      {/* Row 3: Legal Bar (with safe-area padding for mobile bottom bar) */}
      <div className="border-t border-white/10 pb-20 md:pb-0">
        <div className="site-wrap flex flex-col justify-between gap-3 py-6 text-xs text-[#8A909B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. Garthikere, Thirthahalli.
          </p>
          <p>Electrical, Solar, Borewell Motor &amp; Residential Plumbing Engineering</p>
        </div>
      </div>
    </footer>
  );
}
