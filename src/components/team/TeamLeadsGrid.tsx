import React from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import type { ResolvedLeadSpecialist } from "@/lib/teamImages";

export default function TeamLeadsGrid({
  leads,
}: {
  leads: ResolvedLeadSpecialist[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
      {leads.map((lead) => {
        const accentColor = lead.accent === "copper" ? "#C25912" : "#0E6288";
        return (
          <article
            key={lead.id}
            className="flex flex-col justify-between rounded-[14px] border border-black/10 bg-white p-2.5 sm:p-3.5"
          >
            <div>
              {/* Portrait Slot */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-black/8 bg-[#ECEAE3] md:aspect-[3/2]">
                {lead.imageSrc ? (
                  <Image
                    src={lead.imageSrc}
                    alt={`${lead.name}, ${lead.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(17,19,21,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,19,21,0.045) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-black/12 bg-white shadow-xs">
                      <span className="text-xl font-semibold tracking-tight text-[#111315]">
                        {lead.initials}
                      </span>
                    </div>
                    <span className="caption-mono mt-3 text-[#5D636D]">
                      {lead.disciplines.join(" / ").toUpperCase()}
                    </span>
                  </div>
                )}
                <span
                  className="caption-mono absolute top-3 left-3 rounded bg-[#F6F5F0]/92 px-2.5 py-1 text-[#111315] backdrop-blur-xs"
                >
                  {lead.code}
                </span>
              </div>

              {/* Bio & Expertise */}
              <div className="px-2.5 pt-4 pb-3 sm:px-3 sm:pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {lead.disciplines.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded border border-black/10 bg-[#F6F5F0] px-2.5 py-1 font-mono text-xs text-[#434850]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accentColor }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>

                <h3 className="heading-5 mt-3 text-[#111315]">{lead.name}</h3>
                <p className="mt-1 text-sm font-medium text-[#434850]">{lead.role}</p>
                <p className="body-small mt-2 text-[#5D636D]">{lead.expertiseSummary}</p>
              </div>
            </div>

            {/* Direct Call Links */}
            <div className="mt-1 border-t border-black/8 px-2.5 pt-3.5 pb-1.5 sm:px-3">
              <p className="caption-mono mb-2 text-[#5D636D]">DIRECT CALL</p>
              <div
                className={`grid gap-2 ${
                  lead.phones.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {lead.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-black/15 bg-[#F6F5F0] px-3.5 py-2 font-mono text-sm font-semibold text-[#111315] whitespace-nowrap transition-colors duration-150 hover:border-[#111315] hover:bg-[#ECEAE3] active:scale-[0.98] active:bg-[#ECEAE3]"
                  >
                    <Phone
                      size={15}
                      aria-hidden="true"
                      className="shrink-0"
                      style={{ color: accentColor }}
                    />
                    <span>{phone.formatted}</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
