import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";

export default function DisciplinesSection() {
  return (
    <section id="disciplines" className="scroll-mt-16 bg-[#ECEAE3] py-14 sm:py-20 lg:scroll-mt-20 lg:py-28">
      <div className="site-wrap">
        {/* Asymmetric Editorial Head */}
        <div className="grid grid-cols-1 gap-5 border-b border-black/10 pb-8 sm:gap-6 sm:pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="caption-mono mb-3 text-[#C25912]">CORE DISCIPLINES</p>
            <h2 className="heading-2 text-[#111315]">
              Four connected trades, planned under one blueprint.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="body-base text-[#434850]">
              When electrical wiring, solar inverters, borewell starters, and plumbing manifolds are engineered separately, breakers trip and pumps burn. We design and execute all four as one residential system.
            </p>
          </div>
        </div>

        {/* 2x2 Architectural Discipline Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {servicesData.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="interactive-card group flex flex-col justify-between rounded-[14px] border border-black/10 bg-white p-2.5 sm:p-3"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#111315]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="zoom-media object-cover"
                  />
                </div>

                <div className="px-2.5 pt-4 pb-2.5 sm:px-3 sm:pt-5 sm:pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="caption-mono text-[#5D636D]">
                      DISCIPLINE {service.code}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        service.accent === "copper" ? "bg-[#C25912]" : "bg-[#0E6288]"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="heading-5 mt-2 text-[#111315]">{service.title}</h3>
                  <p className="body-small mt-2 text-[#434850]">{service.summary}</p>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-black/8 px-2.5 pt-3.5 pb-2 sm:px-3">
                <span className="min-w-0 font-mono text-xs text-[#5D636D]">
                  {service.keySpecs[0].value}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#111315] transition-colors group-hover:text-[#C25912]">
                  <span>View details</span>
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
