"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function MobileStickyCTA() {
  const pathname = usePathname();

  // Avoid duplicate CTA on the contact page where direct numbers and form are shown
  if (pathname === "/contact") {
    return null;
  }

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/12 bg-[#F6F5F0]/95 backdrop-blur-md md:hidden"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        paddingLeft: "env(safe-area-inset-left, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
    >
      <div className="grid grid-cols-2 gap-2 px-3 py-2">
        {siteConfig.contact.phoneHref ? (
          <a
            href={siteConfig.contact.phoneHref}
            className="btn-secondary min-h-[44px] w-full px-2.5 text-sm whitespace-nowrap"
          >
            <Phone size={16} aria-hidden="true" className="shrink-0" />
            <span>Call now</span>
          </a>
        ) : (
          <Link
            href="/service-areas"
            className="btn-secondary min-h-[44px] w-full px-2.5 text-sm whitespace-nowrap"
          >
            <MapPin size={16} aria-hidden="true" className="shrink-0" />
            <span>Service areas</span>
          </Link>
        )}

        <Link
          href={siteConfig.primaryAction.href}
          className="btn-primary min-h-[44px] w-full px-2.5 text-sm whitespace-nowrap"
        >
          <MessageSquare size={16} aria-hidden="true" className="shrink-0" />
          <span>{siteConfig.primaryAction.label}</span>
        </Link>
      </div>
    </nav>
  );
}
