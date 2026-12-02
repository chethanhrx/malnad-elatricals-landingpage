import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { ServiceSpec, servicesData } from "@/data/services";
import { getResolvedLeadSpecialists } from "@/lib/teamImages";

export default function ServicePageTemplate({ service }: { service: ServiceSpec }) {
  const otherServices = servicesData.filter((s) => s.slug !== service.slug);
  const leads = getResolvedLeadSpecialists();
  const lead = leads.find((item) => item.id === service.leadId);

  return (
    <main className="bg-[#F6F5F0] pt-[calc(3.5rem+env(safe-area-inset-top,0px))] lg:pt-[calc(4.5rem+env(safe-area-inset-top,0px))]">
      {/* Top Discipline Switcher Strip */}
      <div className="border-b border-black/10 bg-[#F6F5F0]">
        <div className="site-wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:py-4">
          <nav aria-label="Breadcrumb" className="caption-mono flex items-center gap-2 text-[#5D636D]">
            <Link href="/" className="inline-flex min-h-[32px] items-center hover:text-[#111315]">
              HOME
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#111315]">DISCIPLINE {service.code}</span>
          </nav>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            {servicesData.map((item) => {
              const active = item.slug === service.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] px-2.5 text-xs font-medium transition-colors active:scale-[0.98] sm:justify-start sm:px-3.5 sm:text-sm ${
                    active
                      ? "bg-[#111315] text-[#F6F5F0]"
                      : "border border-black/12 bg-white text-[#434850] hover:border-black/30 hover:text-[#111315]"
                  }`}
                >
                  <span className="font-mono text-xs opacity-70">{item.code}</span>
                  <span>{item.shortTitle}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Editorial Service Hero */}
      <section className="py-8 sm:py-14 lg:py-20">
        <div className="site-wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p
              className={`caption-mono mb-3 ${
                service.accent === "copper" ? "text-[#C25912]" : "text-[#0E6288]"
              }`}
            >
              DISCIPLINE {service.code} &middot; GARTHIKERE &amp; THIRTHAHALLI
            </p>
            <h1 className="heading-1 text-[#111315]">{service.title}</h1>
            <p className="title-1 mt-4 text-[#434850]">{service.headline}</p>
            <p className="body-base mt-4 text-[#434850]">{service.detailLead}</p>

            {/* Technical Spec Table */}
            <dl className="mt-7 divide-y divide-black/10 border-y border-black/10 sm:mt-8">
              {service.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="caption-mono shrink-0 text-[#5D636D]">{spec.label.toUpperCase()}</dt>
                  <dd className="text-sm font-semibold text-[#111315] sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link href={`/contact?service=${service.slug}`} className="btn-primary w-full sm:w-auto">
                <span>{service.ctaLabel}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              {lead && (
                <a
                  href={lead.phones[0].href}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <Phone size={16} aria-hidden="true" />
                  <span>Call {lead.name}</span>
                </a>
              )}
              <Link href="/our-work" className="btn-secondary w-full sm:w-auto">
                See completed projects
              </Link>
            </div>

            {lead && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-black/10 bg-[#ECEAE3] px-4 py-3">
                <div>
                  <span className="caption-mono text-[#5D636D]">DISCIPLINE LEAD</span>
                  <p className="text-sm font-semibold text-[#111315]">{lead.name}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lead.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-black/10 bg-white px-3 font-mono text-xs font-semibold text-[#111315] hover:border-[#C25912] active:scale-[0.98]"
                    >
                      <Phone size={12} aria-hidden="true" className="text-[#C25912]" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-black/12 bg-[#111315]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Scope Grid */}
      <section className="bg-[#ECEAE3] py-12 sm:py-16 lg:py-24">
        <div className="site-wrap">
          <div className="max-w-2xl">
            <p className="caption-mono mb-2 text-[#5D636D]">SCOPE OF WORK</p>
            <h2 className="heading-2 text-[#111315]">What we install and service</h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-[12px] border border-black/10 bg-white p-5 sm:p-6"
              >
                <div>
                  <span className="caption-mono text-[#5D636D]">
                    {service.code}.{String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="title-2 mt-2 text-[#111315]">{item.name}</h3>
                  <p className="body-small mt-2 text-[#434850]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commissioning & Verification Standards */}
      <section className="bg-[#111315] py-12 text-[#F6F5F0] sm:py-16 lg:py-24">
        <div className="site-wrap grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="caption-mono mb-2 text-[#E57B2E]">VERIFICATION</p>
            <h2 className="heading-3 text-[#F6F5F0]">
              Field checks before handover
            </h2>
            <p className="body-base mt-3 text-[#B4B8BF]">
              Every installation or repair undergoes calibrated load and safety testing prior to handoff.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-white/12 border-y border-white/12">
              {service.fieldChecks.map((check) => (
                <li key={check} className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E57B2E]/15 text-[#E57B2E]">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  <span className="body-base text-[#F6F5F0]">{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related Disciplines */}
      <section className="bg-[#F6F5F0] py-12 sm:py-16 lg:py-20">
        <div className="site-wrap">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-5">
            <h2 className="heading-4 text-[#111315]">Connected disciplines</h2>
            <Link href="/contact" className="inline-flex min-h-[44px] items-center text-sm">
              <span className="text-link">Contact us</span>
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="interactive-card group rounded-[12px] border border-black/10 bg-white p-5"
              >
                <span className="caption-mono text-[#5D636D]">DISCIPLINE {other.code}</span>
                <h3 className="title-1 mt-2 text-[#111315]">{other.title}</h3>
                <p className="body-small mt-1.5 text-[#434850]">{other.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C25912]">
                  <span>Inspect</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
