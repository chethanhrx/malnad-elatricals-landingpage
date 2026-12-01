"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { BrandMark } from "./BrandMark";

const navLinks = [
  ...siteConfig.navigation.services.map((s) => ({
    label: s.label,
    href: s.href,
  })),
  { label: "Our Work", href: "/our-work" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  // Escape key & scroll lock handling
  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-black/10 bg-[#F6F5F0]/95 backdrop-blur-md lg:h-[72px]">
      <div className="site-wrap flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md"
          aria-label={`${siteConfig.brandName} home`}
        >
          <BrandMark />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex min-h-[44px] items-center text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#111315]"
                    : "text-[#434850] hover:text-[#111315]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-2.5 h-[2px] rounded-full bg-[#C25912]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={siteConfig.primaryAction.href}
            className="btn-primary hidden sm:inline-flex"
          >
            {siteConfig.primaryAction.label}
          </Link>

          {/* Animated Menu Toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-black/15 bg-white/60 text-[#111315] transition-transform duration-150 active:scale-95 lg:hidden"
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-[1.75px] w-5 bg-current transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? "top-[7px] rotate-45" : "top-[3px] rotate-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.75px] w-5 bg-current transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? "top-[7px] -rotate-45" : "top-[11px] rotate-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Full-Height Mobile Drawer */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-14 bottom-0 z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#F6F5F0] px-4 pt-6 pb-8 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-black/10 border-y border-black/10">
          {navLinks.map((item, idx) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                style={{
                  transitionDelay: mobileOpen ? `${Math.min(idx * 45, 270)}ms` : "0ms",
                }}
                className={`flex min-h-[54px] items-center justify-between py-3 text-lg font-medium transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                } ${isActive ? "text-[#C25912]" : "text-[#111315]"}`}
              >
                <span>{item.label}</span>
                <span className="caption-mono text-[#5D636D]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </Link>
            );
          })}
          <Link
            href="/service-areas"
            tabIndex={mobileOpen ? 0 : -1}
            style={{
              transitionDelay: mobileOpen ? "300ms" : "0ms",
            }}
            className={`flex min-h-[54px] items-center justify-between py-3 text-lg font-medium transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            } ${pathname === "/service-areas" ? "text-[#C25912]" : "text-[#111315]"}`}
          >
            <span>Service Areas</span>
            <span className="caption-mono text-[#5D636D]">07</span>
          </Link>
        </nav>

        <div className="mt-8 space-y-5">
          <Link
            href={siteConfig.primaryAction.href}
            tabIndex={mobileOpen ? 0 : -1}
            className="btn-primary w-full"
          >
            {siteConfig.primaryAction.label}
          </Link>
          <div className="rounded-lg border border-black/10 bg-[#ECEAE3] p-4">
            <p className="caption-mono text-[#5D636D]">DISPATCH BASE</p>
            <p className="mt-1 text-base font-medium text-[#111315]">
              {siteConfig.location.base}, {siteConfig.location.taluk}
            </p>
            <p className="text-sm text-[#434850]">
              {siteConfig.location.district}, {siteConfig.location.state}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
