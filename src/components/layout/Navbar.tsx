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

const mobileDrawerLinks = [
  ...navLinks,
  { label: "Service Areas", href: "/service-areas" },
  { label: "Standards", href: "/reviews" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  // Escape key & scroll lock handling
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#F6F5F0]/95 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="site-wrap flex h-14 items-center justify-between gap-4 lg:h-[72px] lg:gap-6">
          <Link
            href="/"
            onClick={() => setOpenPath(null)}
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-black/15 bg-white/75 text-[#111315] transition-transform duration-150 active:scale-95 active:bg-[#ECEAE3] lg:hidden"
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
      </header>

      {/* Full-Height Mobile Drawer (rendered outside <header> so backdrop-filter doesn't trap fixed height) */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        style={{
          top: "calc(3.5rem + env(safe-area-inset-top, 0px))",
          paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))",
          paddingLeft: "max(1rem, env(safe-area-inset-left, 0px))",
          paddingRight: "max(1rem, env(safe-area-inset-right, 0px))",
        }}
        className={`fixed inset-x-0 bottom-0 z-[49] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#F6F5F0]/98 pt-5 backdrop-blur-lg transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:hidden ${
          mobileOpen
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col divide-y divide-black/10 border-y border-black/10"
        >
          {mobileDrawerLinks.map((item, idx) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenPath(null)}
                tabIndex={mobileOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                style={{
                  transitionDelay: mobileOpen ? `${Math.min(idx * 40, 280)}ms` : "0ms",
                }}
                className={`-mx-2 flex min-h-[50px] items-center justify-between rounded-md px-2 py-3 text-base font-medium transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:bg-black/[0.04] ${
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
        </nav>

        <div className="mt-6 space-y-4">
          <Link
            href={siteConfig.primaryAction.href}
            onClick={() => setOpenPath(null)}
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
    </>
  );
}
