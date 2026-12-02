import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Standards & Feedback",
  description:
    "How Malnad Electricals verifies residential electrical, solar, borewell, and plumbing installations across Garthikere and Thirthahalli.",
};

const signOffStandards = [
  {
    code: "STD-01",
    title: "Circuit & Insulation Verification",
    detail:
      "Before energizing a newly wired residence, we test conductor insulation resistance, polarity at every socket, and trip sensitivity across 30mA residual current breakers.",
  },
  {
    code: "STD-02",
    title: "Solar Array & Surge Sign Off",
    detail:
      "Every solar string is checked for open circuit voltage, inverter anti islanding behaviour, and roof tile sealing prior to commissioning.",
  },
  {
    code: "STD-03",
    title: "Borewell Amp Draw Logging",
    detail:
      "Submersible motors are measured for balanced phase current draw and starter relay calibration so low grid voltage does not burn stator windings.",
  },
  {
    code: "STD-04",
    title: "Hydrostatic Pressure Holding",
    detail:
      "Water manifolds and tank headers undergo static pressure checks with serviceable brass unions installed at every pump connection.",
  },
];

export default function ReviewsPage() {
  return (
    <main className="bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28">
      <div className="site-wrap">
        <div className="max-w-3xl pb-8 sm:pb-12">
          <p className="caption-mono mb-3 text-[#C25912]">QUALITY &amp; ACCOUNTABILITY</p>
          <h1 className="heading-1 text-[#111315]">
            Verified testing before we publish claims.
          </h1>
          <p className="body-large mt-4 text-[#434850]">
            We never publish anonymous or invented reviews. Homeowners in Garthikere and Thirthahalli can inspect our physical handover protocol below or request local site references during consultation.
          </p>
        </div>

        {/* 4-Point Physical Sign-Off Standards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {signOffStandards.map((item) => (
            <div
              key={item.code}
              className="rounded-[14px] border border-black/10 bg-white p-5 sm:p-8"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="caption-mono text-[#C25912]">{item.code}</span>
                <CheckCircle2 size={18} className="shrink-0 text-[#1F6E43]" aria-hidden="true" />
              </div>
              <h2 className="heading-5 mt-3 text-[#111315]">{item.title}</h2>
              <p className="body-small mt-2 text-[#434850]">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Direct Feedback & Reference Invitation */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-[14px] border border-black/12 bg-[#ECEAE3] p-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="heading-4 text-[#111315]">
              Worked with our Garthikere crew recently?
            </h2>
            <p className="body-base mt-2 text-[#434850]">
              Share verified feedback on a completed installation or ask to speak with nearby Thirthahalli homeowners prior to starting your build.
            </p>
          </div>
          <Link href="/contact" className="btn-primary w-full shrink-0 sm:w-auto">
            <span>Contact our team</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
