import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75svh] items-center bg-[#F6F5F0] pt-24 pb-20">
      <div className="site-wrap">
        <div className="max-w-xl">
          <p className="caption-mono text-[#C25912]">ERROR 404</p>
          <h1 className="heading-1 mt-3 text-[#111315]">Page not found.</h1>
          <p className="body-large mt-4 text-[#434850]">
            The requested route does not exist or has moved. Return home or open a specific engineering discipline below.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              <span>Return home</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Book site visit
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
