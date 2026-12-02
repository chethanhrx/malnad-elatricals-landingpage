import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <main className="flex min-h-[75svh] items-center bg-[#F6F5F0] pt-[calc(5rem+env(safe-area-inset-top,0px))] pb-14 sm:pt-24 sm:pb-20">
      <div className="site-wrap">
        <div className="max-w-xl">
          <p className="caption-mono text-[#C25912]">ERROR 404</p>
          <h1 className="heading-1 mt-3 text-[#111315]">Page not found.</h1>
          <p className="body-large mt-4 text-[#434850]">
            The requested route does not exist or has moved. Return home or open a specific engineering discipline below.
          </p>
          <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3">
            <Link href="/" className="btn-primary w-full sm:w-auto">
              <span>Return home</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href={siteConfig.primaryAction.href} className="btn-secondary w-full sm:w-auto">
              {siteConfig.primaryAction.label}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
