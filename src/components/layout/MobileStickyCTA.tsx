"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function MobileStickyCTA() {
  const pathname = usePathname();

  // Avoid duplicate CTA on the contact page itself unless a live phone line is configured
  if (pathname === "/contact" && !siteConfig.contact.phoneHref) {
    return null;
  }

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/12 bg-[#F6F5F0]/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="grid grid-cols-2 gap-2 px-3 py-2">
        {siteConfig.contact.phoneHref ? (
          <a
            href={siteConfig.contact.phoneHref}
            className="btn-secondary min-h-[44px] w-full text-sm"
          >
            <Phone size={16} aria-hidden="true" />
            <span>Call base</span>
          </a>
        ) : (
          <Link
            href="/service-areas"
            className="btn-secondary min-h-[44px] w-full text-sm"
          >
            <MessageSquare size={16} aria-hidden="true" />
            <span>Service areas</span>
          </Link>
        )}

        <Link
          href={siteConfig.primaryAction.href}
          className="btn-primary min-h-[44px] w-full text-sm"
        >
          <CalendarCheck size={16} aria-hidden="true" />
          <span>{siteConfig.primaryAction.label}</span>
        </Link>
      </div>
    </nav>
  );
}
