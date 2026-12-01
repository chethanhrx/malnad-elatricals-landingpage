import React from "react";
import { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { servicesData } from "@/data/services";

const service = servicesData.find((s) => s.slug === "motor-borewell")!;

export const metadata: Metadata = {
  title: "Borewell Motor Installation & Winding",
  description:
    "Submersible borewell pump installation, lifting, in house copper motor rewinding, and starter panel work in Garthikere and Thirthahalli.",
};

export default function MotorServicePage() {
  return <ServicePageTemplate service={service} />;
}
