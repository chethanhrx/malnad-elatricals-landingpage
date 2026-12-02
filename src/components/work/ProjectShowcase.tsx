"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { engineeringProjects } from "@/data/services";

const categories = ["All", "Electrical", "Solar", "Motor & Plumbing"] as const;
type CategoryFilter = (typeof categories)[number];

export default function ProjectShowcase() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const filtered =
    filter === "All"
      ? engineeringProjects
      : engineeringProjects.filter((p) => p.category.includes(filter));

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div className="border-b border-black/10 pb-4 sm:pb-6">
        <div
          role="tablist"
          aria-label="Filter completed work by trade"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`min-h-[44px] whitespace-nowrap rounded-[6px] px-3.5 text-sm font-medium transition-colors duration-150 active:scale-[0.98] sm:px-4 ${
                  active
                    ? "bg-[#111315] text-[#F6F5F0]"
                    : "border border-black/15 bg-white text-[#434850] hover:border-black/35 hover:text-[#111315]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="interactive-card flex flex-col justify-between rounded-[14px] border border-black/10 bg-white p-2.5 sm:p-3"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#111315]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="zoom-media object-cover"
                />
              </div>

              <div className="px-2.5 pt-4 pb-2.5 sm:px-3 sm:pt-5 sm:pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="caption-mono text-[#C25912]">
                    {project.category.toUpperCase()}
                  </span>
                  <span className="caption-mono text-[#5D636D]">{project.location}</span>
                </div>

                <h2 className="heading-5 mt-2 text-[#111315]">{project.title}</h2>
                <p className="body-small mt-2 text-[#434850]">{project.summary}</p>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 px-2.5 pt-3.5 pb-1.5 sm:mt-3 sm:px-3 sm:pt-4 sm:pb-2">
              <div className="flex flex-wrap gap-1.5">
                {project.scope.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-black/10 bg-[#F6F5F0] px-2 py-1 font-mono text-xs text-[#434850]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#111315] hover:text-[#C25912]"
              >
                <span>Similar scope</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
