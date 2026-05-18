"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { projects } from "@/data";
import { useState } from "react";

const categories = ["All", "Residential", "Commercial", "Institutional"];

export default function ProjectsPageClient() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main className="pt-32 bg-surface min-h-screen">
        {/* Header */}
        <section className="px-6 md:px-20 pb-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className="text-label-caps text-on-surface-variant mb-4 block"
                style={{ letterSpacing: "0.15em" }}
              >
                PORTFOLIO
              </span>
              <h1
                className="mb-6"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "clamp(40px, 5vw, 64px)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                }}
              >
                Selected Works
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-xl">
                A curated collection of architectural projects that embody our
                philosophy of purposeful minimalism.
              </p>
            </motion.div>

            {/* Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex gap-2 mt-12 flex-wrap"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`text-label-caps px-5 py-2.5 border transition-all duration-300 ${
                    activeFilter === cat
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-transparent text-on-surface-variant border-outline/20 hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Project Grid — Cinematic list with full-width cards */}
        <section className="px-6 md:px-20 pb-32">
          <div className="max-w-7xl mx-auto space-y-1">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="group block relative"
                >
                  <div className="relative aspect-[21/9] overflow-hidden">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="100vw"
                      quality={80}
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500" />

                    {/* Content — bottom of card */}
                    <div className="absolute inset-x-0 bottom-0 z-10 px-8 md:px-12 pb-8 md:pb-10">
                      <div className="flex items-end justify-between">
                        <div>
                          <p
                            className="text-label-caps text-white/60 mb-2"
                            style={{ letterSpacing: "0.15em" }}
                          >
                            {project.location}
                          </p>
                          <h2
                            className="text-white"
                            style={{
                              fontFamily: "var(--font-headline)",
                              fontSize: "clamp(28px, 4vw, 48px)",
                              fontWeight: 400,
                            }}
                          >
                            {project.title}
                          </h2>
                        </div>
                        <div className="hidden md:flex items-center gap-6 shrink-0">
                          <div className="text-right">
                            <p className="text-label-caps text-white/40 mb-1">
                              {project.category}
                            </p>
                            <p className="text-white/80 text-sm">
                              {project.year}
                            </p>
                          </div>
                          <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:bg-white">
                            <ArrowUpRight
                              size={16}
                              className="text-white group-hover:text-black transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
