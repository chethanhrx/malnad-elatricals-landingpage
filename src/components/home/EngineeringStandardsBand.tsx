import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const commissioningLedger = [
  {
    code: "CHK-01",
    system: "Electrical",
    check: "Megger insulation resistance and 30mA RCCB trip verification across every wet circuit.",
  },
  {
    code: "CHK-02",
    system: "Solar PV",
    check: "Open circuit array voltage, waterproof roof flashing seal, and grid changeover failover.",
  },
  {
    code: "CHK-03",
    system: "Borewell",
    check: "Phase amperage logging against nameplate rating and resin waterproof cable joint test.",
  },
  {
    code: "CHK-04",
    system: "Plumbing",
    check: "Static hydrostatic line pressure hold and brass isolation union check on pump headers.",
  },
];

export default function EngineeringStandardsBand() {
  return (
    <section className="studio-blueprint-grid bg-[#111315] py-14 text-[#F6F5F0] sm:py-20 lg:py-28">
      <div className="site-wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-5">
          <p className="caption-mono mb-3 text-[#E57B2E]">FIELD STANDARDS</p>
          <h2 className="heading-2 text-[#F6F5F0]">
            Tested under real load before handover.
          </h2>
          <p className="body-base mt-4 text-[#B4B8BF]">
            Rural power fluctuations and heavy seasonal rain punish shortcuts. Our crew documents every circuit, motor relay, and pressurized water line using calibrated test meters prior to completion.
          </p>

          <div className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-white/12 bg-[#181B1F] sm:mt-8">
            <Image
              src="/images/craftsmanship-tools.jpg"
              alt="Electrical schematic blueprint, clamp multimeter, copper lugs, and brass fittings on an engineering bench"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <div className="rounded-[14px] border border-white/12 bg-[#181B1F] p-5 sm:p-8">
            <div className="flex flex-col gap-1.5 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="title-2 text-[#F6F5F0]">Commissioning checklist</h3>
              <span className="caption-mono text-[#9BA1AC]">4 DISCIPLINE PROTOCOL</span>
            </div>

            <div className="divide-y divide-white/10">
              {commissioningLedger.map((row) => (
                <div
                  key={row.code}
                  className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-5"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="caption-mono shrink-0 text-[#E57B2E]">{row.code}</span>
                    <span className="text-sm font-semibold text-[#F6F5F0]">
                      {row.system}
                    </span>
                  </div>
                  <p className="body-small text-[#C2C6CE] sm:col-span-8">{row.check}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <span className="text-sm text-[#9BA1AC]">
                Executed by our seven member team in Garthikere
              </span>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#E57B2E] transition-colors hover:text-[#f59c57] active:text-[#f59c57]"
              >
                <span>Meet the engineering crew</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
