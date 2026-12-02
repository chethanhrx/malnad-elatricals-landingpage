import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Electrical, solar, borewell motor, and plumbing services across Garthikere, Thirthahalli, Agumbe, and surrounding Malnad regions.",
};

const regionalConditions = [
  {
    factor: "Heavy monsoon moisture",
    engineering:
      "Weatherproof junction seals, 30mA RCCB protection on outdoor circuits, and flashed roof solar mounts.",
  },
  {
    factor: "Voltage fluctuations",
    engineering:
      "Properly sized copper feeders, phase preventers, and calibrated thermal overload relays on borewell starters.",
  },
  {
    factor: "Valley lightning surges",
    engineering:
      "Dedicated DC and AC surge protection devices tied to hydrated chemical earthing pits.",
  },
];

export default function ServiceAreasPage() {
  return (
    <main className="bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28">
      <div className="site-wrap">
        <div className="max-w-3xl pb-8 sm:pb-12">
          <p className="caption-mono mb-3 text-[#C25912]">DISPATCH TERRITORY</p>
          <h1 className="heading-1 text-[#111315]">
            Serving Garthikere, Thirthahalli, and neighbouring Malnad estates.
          </h1>
          <p className="body-large mt-4 text-[#434850]">
            Our crew dispatches directly from Garthikere with calibrated test gear, submersible rigging tools, and spare switchgear for residential and farm infrastructure.
          </p>
        </div>

        {/* Service Town Cards */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {siteConfig.serviceTowns.map((town, index) => (
            <div
              key={town.name}
              className="flex flex-col justify-between rounded-[14px] border border-black/10 bg-white p-5 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#C25912]">
                    <MapPin size={14} aria-hidden="true" className="shrink-0" />
                    <span>{town.zone.toUpperCase()}</span>
                  </span>
                  <span className="caption-mono text-[#5D636D]">
                    ZONE {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="heading-4 mt-3 text-[#111315]">{town.name}</h2>
                <p className="body-base mt-2 text-[#434850]">{town.focus}</p>
              </div>

              <div className="mt-5 border-t border-black/8 pt-3 sm:mt-6 sm:pt-4">
                <Link
                  href={`/contact?area=${encodeURIComponent(town.name)}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#C25912] active:text-[#C25912]"
                >
                  <span>Contact us for {town.name}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Local Climate Engineering Table */}
        <div className="mt-12 rounded-[14px] border border-black/12 bg-[#ECEAE3] p-5 sm:mt-16 sm:p-10">
          <div className="max-w-2xl">
            <p className="caption-mono mb-2 text-[#5D636D]">MALNAD FIELD REALITIES</p>
            <h2 className="heading-3 text-[#111315]">
              Built specifically for Western Ghats terrain
            </h2>
          </div>

          <div className="mt-6 divide-y divide-black/10 border-t border-black/10 sm:mt-8">
            {regionalConditions.map((item) => (
              <div
                key={item.factor}
                className="grid grid-cols-1 gap-1.5 py-4 sm:gap-2 sm:py-5 md:grid-cols-12 md:items-baseline"
              >
                <div className="text-base font-semibold text-[#111315] md:col-span-4">
                  {item.factor}
                </div>
                <p className="body-base text-[#434850] md:col-span-8">{item.engineering}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
