import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function FeaturedWorkSection() {
  return (
    <section className="bg-[#F6F5F0] py-20 lg:py-28">
      <div className="site-wrap">
        <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="caption-mono mb-2 text-[#C25912]">FIELD COVERAGE</p>
            <h2 className="heading-2 text-[#111315]">
              Dispatched directly from Garthikere across Thirthahalli.
            </h2>
          </div>
          <Link href="/service-areas" className="text-link text-sm">
            <span>View service corridor</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteConfig.serviceTowns.map((area, index) => (
            <Link
              key={area.name}
              href={`/contact?area=${encodeURIComponent(area.name)}`}
              className="interactive-card group flex flex-col justify-between rounded-[14px] border border-black/10 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C25912]">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{area.zone.toUpperCase()}</span>
                  </span>
                  <span className="caption-mono text-[#5D636D]">
                    ZONE {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="heading-5 mt-3 text-[#111315]">{area.name}</h3>
                <p className="body-small mt-2 text-[#434850]">{area.focus}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4">
                <span className="font-mono text-xs text-[#5D636D]">
                  Garthikere dispatch crew
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] transition-colors group-hover:text-[#C25912]">
                  <span>Book visit</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
