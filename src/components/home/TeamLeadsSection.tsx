import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TeamLeadsGrid from "@/components/team/TeamLeadsGrid";
import { getResolvedLeadSpecialists } from "@/lib/teamImages";
import { siteConfig } from "@/data/site";

export default function TeamLeadsSection() {
  const leads = getResolvedLeadSpecialists();

  return (
    <section className="bg-[#ECEAE3] py-14 sm:py-20 lg:py-28">
      <div className="site-wrap">
        <div className="flex flex-col justify-between gap-3 border-b border-black/10 pb-6 sm:flex-row sm:items-end sm:gap-4 sm:pb-8">
          <div className="max-w-2xl">
            <p className="caption-mono mb-2 text-[#C25912]">DIRECT CONTACTS</p>
            <h2 className="heading-2 text-[#111315]">
              Call our lead specialists directly.
            </h2>
          </div>
          <Link
            href={siteConfig.primaryAction.href}
            className="inline-flex min-h-[44px] items-center self-start text-sm sm:self-auto"
          >
            <span className="text-link">
              <span>{siteConfig.primaryAction.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="mt-8 sm:mt-10">
          <TeamLeadsGrid leads={leads} />
        </div>
      </div>
    </section>
  );
}
