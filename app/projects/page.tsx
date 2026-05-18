import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore the portfolio of Vatsal Acharya Architects — residential, commercial, and institutional projects across India.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
