import React from "react";
import { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { servicesData } from "@/data/services";

const service = servicesData.find((s) => s.slug === "plumbing")!;

export const metadata: Metadata = {
  title: "Residential Plumbing & Water Line Piping",
  description:
    "Pressurized CPVC and HDPE water lines, brass distribution manifolds, overhead tank piping, and pump plumbing in Thirthahalli.",
};

export default function PlumbingServicePage() {
  return <ServicePageTemplate service={service} />;
}
