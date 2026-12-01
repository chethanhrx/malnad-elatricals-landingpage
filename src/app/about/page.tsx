import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { crewUnits, workSteps } from "@/data/team";

export const metadata: Metadata = {
  title: "About Our Crew",
  description:
    "Meet the seven member electrical, solar, borewell motor, and plumbing crew based in Garthikere, Thirthahalli.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#F6F5F0] pt-24 lg:pt-32">
      {/* Editorial Intro Split */}
      <section className="pb-16 lg:pb-24">
        <div className="site-wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="caption-mono mb-3 text-[#C25912]">GARTHIKERE BASE &middot; 7 SPECIALISTS</p>
            <h1 className="heading-1 text-[#111315]">
              One local crew handling every wire, panel, pump, and pipe.
            </h1>
            <p className="body-large mt-5 text-[#434850]">
              Based in Garthikere, Thirthahalli, our seven member technical team works directly with homeowners, builders, and estates across Malnad. Keeping electrical, solar, borewell winding, and plumbing under one roof removes finger pointing between trades.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                <span>Book site visit</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/service-areas" className="btn-secondary">
                View coverage areas
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-black/12 bg-[#111315]">
              <Image
                src="/images/craftsmanship-tools.jpg"
                alt="Malnad Electricals workshop bench with architectural schematic, multimeter, copper lugs, and brass fittings"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Functional Crew Desks */}
      <section className="bg-[#ECEAE3] py-16 lg:py-24">
        <div className="site-wrap">
          <div className="max-w-2xl">
            <p className="caption-mono mb-2 text-[#5D636D]">TEAM STRUCTURE</p>
            <h2 className="heading-2 text-[#111315]">Seven technicians across four field desks</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {crewUnits.map((unit) => (
              <div
                key={unit.id}
                className="flex flex-col justify-between rounded-[12px] border border-black/10 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="caption-mono text-[#C25912]">{unit.unitCode}</span>
                    <span className="caption-mono text-[#5D636D]">{unit.headcount}</span>
                  </div>
                  <h3 className="heading-5 mt-2 text-[#111315]">{unit.discipline}</h3>
                  <p className="body-small mt-2 text-[#434850]">{unit.scope}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-black/8 pt-4">
                  {unit.fieldStandards.map((std) => (
                    <li
                      key={std}
                      className="rounded border border-black/10 bg-[#F6F5F0] px-2.5 py-1 font-mono text-xs text-[#434850]"
                    >
                      {std}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four-Step Field Process */}
      <section className="bg-[#F6F5F0] py-16 lg:py-24">
        <div className="site-wrap">
          <div className="max-w-2xl border-b border-black/10 pb-8">
            <p className="caption-mono mb-2 text-[#5D636D]">HOW WE WORK</p>
            <h2 className="heading-2 text-[#111315]">From first site visit to tested handover</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((item) => (
              <div key={item.step} className="border-t-2 border-[#111315] pt-5">
                <span className="caption-mono text-[#C25912]">STEP {item.step}</span>
                <h3 className="title-1 mt-2 text-[#111315]">{item.title}</h3>
                <p className="body-small mt-2 text-[#434850]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
