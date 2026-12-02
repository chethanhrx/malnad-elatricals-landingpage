import React from "react";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="7"
          fill={inverse ? "#F6F5F0" : "#111315"}
        />
        <path
          d="M8 22V10h3.2l4.8 7.4L20.8 10H24v12h-3v-7.2L16.8 21h-1.6L11 14.8V22H8Z"
          fill={inverse ? "#111315" : "#F6F5F0"}
        />
        <rect x="21" y="7" width="4" height="2.5" rx="0.75" fill="#E57B2E" />
      </svg>
      <span
        className={`whitespace-nowrap text-base font-semibold tracking-tight ${
          inverse ? "text-[#F6F5F0]" : "text-[#111315]"
        }`}
      >
        Malnad Electricals
      </span>
    </span>
  );
}
