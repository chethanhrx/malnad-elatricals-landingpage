import React from "react";
import { Metadata } from "next";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { servicesData } from "@/data/services";

const service = servicesData.find((s) => s.slug === "electrical")!;

export const metadata: Metadata = {
  title: "Electrical Wiring & Panel Services",
  description:
    "Complete house electrical wiring, three phase MCB and RCCB distribution boards, earthing, and fault finding in Garthikere and Thirthahalli.",
};

export default function ElectricalServicePage() {
  return <ServicePageTemplate service={service} />;
}
