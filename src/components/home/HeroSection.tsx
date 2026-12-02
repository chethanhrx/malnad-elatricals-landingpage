"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-start bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-10 sm:pt-24 sm:pb-12 lg:items-center lg:pt-24 lg:pb-14">
      <div className="site-wrap grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <motion.div
          className="lg:col-span-5"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="caption-mono mb-3 text-[#C25912] sm:mb-4">
            GARTHIKERE &middot; THIRTHAHALLI &middot; KARNATAKA
          </p>

          <h1 className="heading-1 hero-heading-tone max-w-[680px]">
            Home electrical,{" "}
            <br className="hidden lg:inline" />
            solar, borewell, and{" "}
            <br className="hidden lg:inline" />
            plumbing engineering.
          </h1>

          <p className="body-large mt-4 max-w-[540px] text-[#434850] sm:mt-5">
            A seven member technical crew wiring residences, mounting rooftop solar arrays, servicing submersible borewell pumps, and piping water manifolds across Malnad.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3">
            <Link href={siteConfig.primaryAction.href} className="btn-primary w-full sm:w-auto">
              <span>{siteConfig.primaryAction.label}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#disciplines" className="btn-secondary w-full sm:w-auto">
              Explore disciplines
            </Link>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-black/10 pt-4 sm:mt-8 sm:grid-cols-3 sm:pt-5">
            <div>
              <dt className="caption-mono text-[#5D636D]">TRADES</dt>
              <dd className="mt-1 text-base font-semibold text-[#111315] sm:text-lg">
                04 Integrated
              </dd>
            </div>
            <div>
              <dt className="caption-mono text-[#5D636D]">FIELD CREW</dt>
              <dd className="mt-1 text-base font-semibold text-[#111315] sm:text-lg">
                07 Specialists
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="caption-mono text-[#5D636D]">COVERAGE</dt>
              <dd className="mt-1 text-base font-semibold text-[#111315] sm:text-lg">
                Thirthahalli
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right Architectural Residence Showcase */}
        <motion.div
          className="lg:col-span-7"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-black/12 bg-[#111315]">
            <Image
              src="/images/malnad-residence.jpg"
              alt="Contemporary Malnad residence with pitched clay tile roof, integrated solar array, laterite stonework, and exterior sconce lighting in Garthikere"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
