import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { leadSpecialists } from "@/data/team";
import { BrandMark } from "./BrandMark";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111315] text-[#F6F5F0]">
      {/* Row 1: Architectural Closing Action Band */}
      <div className="border-b border-white/12">
        <div className="site-wrap flex flex-col items-start justify-between gap-6 py-12 sm:py-16 lg:flex-row lg:items-end lg:py-20">
          <div className="max-w-2xl">
            <p className="caption-mono mb-3 text-[#E57B2E]">
              GARTHIKERE &middot; THIRTHAHALLI
            </p>
            <h2 className="heading-3 text-[#F6F5F0]">
              Plan electrical, solar, borewell, or plumbing work with one local engineering crew.
            </h2>
          </div>
          <Link href={siteConfig.primaryAction.href} className="btn-dark w-full shrink-0 sm:w-auto">
            <span>{siteConfig.primaryAction.label}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Row 2: Directory Columns */}
      <div className="site-wrap grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-4">
          <Link href="/" className="inline-flex min-h-[44px] items-center">
            <BrandMark inverse />
          </Link>
          <p className="body-small mt-3 max-w-sm text-[#B4B8BF]">
            {siteConfig.tagline} Built and maintained by a dedicated seven member team based in Garthikere.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-5 lg:grid-cols-5 lg:gap-8">
          <div className="lg:col-span-3">
            <h3 className="caption-mono mb-3 text-[#9BA1AC]">DISCIPLINES</h3>
            <ul className="space-y-1">
              {siteConfig.navigation.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#C2C6CE] transition-colors duration-150 hover:text-white active:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="caption-mono mb-3 text-[#9BA1AC]">PRACTICE</h3>
            <ul className="space-y-1">
              {siteConfig.navigation.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-[#C2C6CE] transition-colors duration-150 hover:text-white active:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <h3 className="caption-mono mb-3 text-[#9BA1AC]">DISPATCH BASE</h3>
          <address className="not-italic text-sm leading-relaxed text-[#C2C6CE]">
            {siteConfig.location.base}, {siteConfig.location.taluk}
            <br />
            {siteConfig.location.district}, {siteConfig.location.state}
          </address>
          <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
            {leadSpecialists.map((lead) => (
              <div key={lead.id} className="text-xs">
                <p className="font-medium text-[#F6F5F0]">{lead.name}</p>
                <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1">
                  {lead.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex min-h-[44px] items-center font-mono text-xs text-[#E57B2E] hover:underline"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Legal Bar (with safe-area padding for mobile bottom bar) */}
      <div className="border-t border-white/10 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        <div className="site-wrap flex flex-col justify-between gap-2 py-6 text-xs text-[#9BA1AC] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. Garthikere, Thirthahalli.
          </p>
          <p>Electrical, Solar, Borewell Motor &amp; Residential Plumbing Engineering</p>
        </div>
      </div>
    </footer>
  );
}
