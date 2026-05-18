import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the philosophy and team behind Vatsal Acharya Architects — an architecture practice rooted in essentialism.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
