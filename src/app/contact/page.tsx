import React, { Suspense } from "react";
import { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getResolvedLeadSpecialists } from "@/lib/teamImages";
import TeamLeadsGrid from "@/components/team/TeamLeadsGrid";
import EnquiryForm from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Manjunath H R (Wiring & Motor) or Adarsha H R (Solar & Plumbing) at Malnad Electricals in Garthikere and Thirthahalli.",
};

export default function ContactPage() {
  const leads = getResolvedLeadSpecialists();

  return (
    <main className="bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-28">
      <div className="site-wrap">
        {/* Page Header */}
        <div className="max-w-3xl pb-8 sm:pb-10">
          <p className="caption-mono mb-3 text-[#C25912]">GARTHIKERE DISPATCH</p>
          <h1 className="heading-1 text-[#111315]">Contact us.</h1>
          <p className="body-large mt-4 text-[#434850]">
            Call Manjunath H R directly for electrical wiring and borewell motor service, or Adarsha H R for rooftop solar and residential plumbing across Garthikere and Thirthahalli.
          </p>
        </div>

        {/* Lead Specialist Cards with Portrait Slots & Direct Call Links */}
        <section aria-label="Direct lead contacts" className="pb-12 sm:pb-16">
          <TeamLeadsGrid leads={leads} />
        </section>

        {/* Enquiry Form & Dispatch Base Info */}
        <div className="grid grid-cols-1 gap-8 border-t border-black/10 pt-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-14">
          {/* Form Column (first below leads on mobile) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <Suspense
              fallback={
                <div className="rounded-[14px] border border-black/12 bg-white p-6 font-mono text-sm text-[#5D636D] sm:p-8">
                  Loading enquiry form...
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>

          {/* Dispatch Base Details */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <dl className="divide-y divide-black/10 border-y border-black/10">
              <div className="py-4">
                <dt className="caption-mono text-[#5D636D]">BASE LOCATION</dt>
                <dd className="mt-1 text-base font-semibold text-[#111315]">
                  {siteConfig.location.base}, {siteConfig.location.taluk}
                </dd>
                <dd className="text-sm text-[#434850]">
                  {siteConfig.location.district}, {siteConfig.location.state}
                </dd>
              </div>

              <div className="py-4">
                <dt className="caption-mono text-[#5D636D]">SERVICE CORRIDOR</dt>
                <dd className="mt-1 text-sm text-[#434850]">
                  {siteConfig.location.serviceScope}
                </dd>
              </div>

              <div className="py-4">
                <dt className="caption-mono text-[#5D636D]">DIRECT NUMBERS</dt>
                <dd className="mt-2 space-y-2 text-sm text-[#111315]">
                  {leads.map((lead) => (
                    <div key={lead.id} className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium">{lead.name}</span>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-[#C25912]">
                        {lead.phones.map((phone) => (
                          <a key={phone.href} href={phone.href} className="hover:underline">
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-6 rounded-[12px] border border-black/10 bg-[#ECEAE3] p-5 sm:mt-8">
              <p className="caption-mono text-[#5D636D]">HOW WE RESPOND</p>
              <ol className="mt-3 space-y-2 text-sm text-[#434850]">
                <li>1. Speak directly with the specialist for your electrical, motor, solar, or plumbing scope.</li>
                <li>2. Review existing panels, borewell depth, or pipe headers on site in person.</li>
                <li>3. Agree on rated hardware materials and execution schedule.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
