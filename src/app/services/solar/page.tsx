import React from "react";
import { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { servicesData } from "@/data/services";

const service = servicesData.find((s) => s.slug === "solar")!;

export const metadata: Metadata = {
  title: "Rooftop Solar Installation & Servicing",
  description:
    "Residential monocrystalline solar installation, hybrid inverters, surge protection, and servicing in Garthikere and Thirthahalli.",
};

export default function SolarServicePage() {
  return <ServicePageTemplate service={service} />;
}
