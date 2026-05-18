"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Compass, Palette, Building2, Hammer, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { services } from "@/data";

const iconMap: Record<string, React.ReactNode> = {
  drafting_compass: <Compass size={32} />,
  design_services: <Palette size={32} />,
  location_city: <Building2 size={32} />,
  construction: <Hammer size={32} />,
};

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We begin by understanding your vision, the site, and the constraints that will shape the project.",
  },
  {
    step: "02",
    title: "Concept",
    description:
      "Translating ideas into spatial narratives through sketches, models, and material studies.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Refining the design through detailed drawings, 3D visualizations, and technical documentation.",
  },
  {
    step: "04",
    title: "Execution",
    description:
      "Overseeing construction to ensure every detail is realized with precision and craft.",
  },
];

export default function ServicesPageClient() {
  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main className="bg-surface">
        {/* Hero */}
        <section className="pt-32 pb-20 md:pb-32 px-6 md:px-20">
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
                WHAT WE DO
              </span>
              <h1
                className="max-w-3xl mb-8"
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "clamp(36px, 5vw, 64px)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                }}
              >
                Comprehensive services for every phase of your project.
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl">
                From initial concept to final construction, we provide
                end-to-end architectural services designed to create spaces of
                lasting value.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-6 md:px-20 pb-20 md:pb-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-outline/10 py-12 pr-12 group"
              >
                <div className="flex items-start gap-6">
                  <div className="text-primary mt-1 shrink-0 transition-transform duration-500 group-hover:scale-110">
                    {iconMap[service.icon] || <Compass size={32} />}
                  </div>
                  <div>
                    <h3
                      className="text-headline-md mb-4 group-hover:text-on-surface-variant transition-colors duration-300"
                      style={{ fontSize: "24px" }}
                    >
                      {service.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant max-w-md">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Process Timeline */}
        <section className="px-6 md:px-20 py-20 md:py-32 bg-primary text-on-primary">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <span
                className="text-label-caps text-white/50 block mb-4"
                style={{ letterSpacing: "0.15em" }}
              >
                OUR PROCESS
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-headline)",
                  fontSize: "clamp(28px, 4vw, 48px)",
                  fontWeight: 400,
                }}
              >
                From vision to reality.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
              {process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className="border-t border-white/10 pt-8 pb-12 pr-8"
                >
                  <p
                    className="text-white/30 mb-4"
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "48px",
                      fontWeight: 400,
                    }}
                  >
                    {step.step}
                  </p>
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "24px",
                      fontWeight: 400,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-20 py-20 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="mb-6 italic"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 400,
              }}
            >
              Ready to begin?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-10 max-w-lg mx-auto">
              Every great building starts with a conversation.
            </p>
            <Link
              href="/contact"
              className="gold-fill-btn inline-flex items-center gap-3 border border-primary px-12 py-4 text-label-caps text-primary tracking-widest group"
            >
              GET IN TOUCH
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
