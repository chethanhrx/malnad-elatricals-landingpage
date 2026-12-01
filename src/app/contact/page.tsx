import React, { Suspense } from "react";
import { Metadata } from "next";
import { siteConfig } from "@/data/site";
import EnquiryForm from "@/components/contact/EnquiryForm";

export const metadata: Metadata = {
  title: "Book Site Visit",
  description:
    "Schedule an electrical, solar, borewell motor, or plumbing inspection in Garthikere and Thirthahalli.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#F6F5F0] pt-24 pb-20 lg:pt-32 lg:pb-28">
      <div className="site-wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Dispatch Base Info */}
          <div className="lg:col-span-5">
            <p className="caption-mono mb-3 text-[#C25912]">GARTHIKERE DISPATCH</p>
            <h1 className="heading-1 text-[#111315]">
              Schedule an on site assessment.
            </h1>
            <p className="body-large mt-4 text-[#434850]">
              Share whether you need house wiring, a rooftop solar check, borewell pump lifting, or plumbing work in Garthikere or Thirthahalli.
            </p>

            <dl className="mt-8 divide-y divide-black/10 border-y border-black/10">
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

              {siteConfig.contact.phoneDisplay && siteConfig.contact.phoneHref && (
                <div className="py-4">
                  <dt className="caption-mono text-[#5D636D]">DIRECT LINE</dt>
                  <dd className="mt-1">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="font-mono text-base font-semibold text-[#C25912] hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-8 rounded-[12px] border border-black/10 bg-[#ECEAE3] p-5">
              <p className="caption-mono text-[#5D636D]">WHAT HAPPENS NEXT</p>
              <ol className="mt-3 space-y-2 text-sm text-[#434850]">
                <li>1. Confirm your site location and fault or blueprint scope.</li>
                <li>2. Inspect existing panels, borewell depth, or water headers in person.</li>
                <li>3. Agree on rated hardware materials and execution schedule.</li>
              </ol>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-[14px] border border-black/12 bg-white p-8 font-mono text-sm text-[#5D636D]">
                  Loading enquiry form...
                </div>
              }
            >
              <EnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
