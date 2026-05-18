import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive architectural services — design, interiors, urban planning, and renovation by Vatsal Acharya Architects.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
