"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "@/hooks/useInView";
import { projects } from "@/data";

const gridConfig = [
  { colSpan: "md:col-span-8", mt: "", aspect: "aspect-video" },
  { colSpan: "md:col-span-4", mt: "mt-12 md:mt-40", aspect: "aspect-[3/4]" },
  { colSpan: "md:col-span-5", mt: "md:-mt-20", aspect: "aspect-[4/5]" },
  { colSpan: "md:col-span-7", mt: "mt-12", aspect: "aspect-video" },
];

export default function FeaturedProjects() {
  const [ref, isInView] = useInView({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className="py-20 md:py-40 px-5 md:px-20 bg-surface-container-low"
      id="projects"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <span className="text-label-caps text-secondary mb-4 block">
              PORTFOLIO
            </span>
            <h2 className="text-headline-md">Selected Works</h2>
          </div>
          <a
            href="#"
            className="hidden md:block text-label-caps custom-underline"
          >
            Archive 2023—2026
          </a>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.slice(0, 5).map((project, i) => {
            const config = gridConfig[i] || gridConfig[0];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${config.colSpan} group ${config.mt}`}
              >
                <Link href={`/projects/${project.id}`}>
                  <div
                    className={`relative overflow-hidden border border-primary/5 ${config.aspect} cursor-pointer`}
                  >
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      quality={80}
                    />
                  </div>
                </Link>
                <div
                  className={`mt-6 ${
                    i === 0 || i === 3
                      ? "flex justify-between items-baseline"
                      : ""
                  }`}
                >
                  <h3
                    className={`${
                      i === 0 || i === 3
                        ? "text-headline-md"
                        : "text-headline-md"
                    }`}
                    style={
                      i === 1 || i === 2 ? { fontSize: "24px" } : undefined
                    }
                  >
                    {project.title}
                  </h3>
                  <p className="text-label-caps text-on-surface-variant">
                    {project.location}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <Link
            href="/projects"
            className="gold-fill-btn border border-primary px-16 py-5 text-label-caps tracking-widest text-primary uppercase inline-block"
          >
            Explore All Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
