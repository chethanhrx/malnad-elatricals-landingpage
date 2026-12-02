import React from "react";
import { Metadata } from "next";
import ProjectShowcase from "@/components/work/ProjectShowcase";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Completed residential wiring, rooftop solar installations, borewell pumping setups, and plumbing manifolds across Garthikere and Thirthahalli.",
};

export default function OurWorkPage() {
  return (
    <main className="bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28">
      <div className="site-wrap">
        <div className="max-w-3xl pb-8 sm:pb-12">
          <p className="caption-mono mb-3 text-[#C25912]">FIELD PORTFOLIO</p>
          <h1 className="heading-1 text-[#111315]">
            Completed residential systems across Thirthahalli.
          </h1>
          <p className="body-large mt-4 text-[#434850]">
            Representative assemblies showing our wiring layout, solar mounting, submersible pump rigging, and manifold plumbing standards.
          </p>
        </div>

        <ProjectShowcase />
      </div>
    </main>
  );
}
