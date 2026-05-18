"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { stats } from "@/data";
import { useInView } from "@/hooks/useInView";

const values = [
  {
    title: "Essentialism",
    description:
      "We strip away the superfluous to reveal the soul of every space. Every line serves a purpose.",
  },
  {
    title: "Materiality",
    description:
      "We select materials for their longevity, texture, and ability to age gracefully over decades.",
  },
  {
    title: "Context",
    description:
      "Every project is a dialogue between site, climate, culture, and the aspirations of its inhabitants.",
  },
  {
    title: "Light",
    description:
      "We treat light as a building material — shaping it, framing it, and letting it define the experience of space.",
  },
];

export default function AboutPageClient() {
  const [statsRef, statsInView] = useInView({ threshold: 0.15 });
  const counterRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    if (statsInView) {
      counterRefs.current.forEach((el, i) => {
        if (!el) return;
        const target = parseInt(stats[i].value.replace("+", "")) || 0;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          delay: i * 0.2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent =
              Math.round(obj.val) + (stats[i].value.includes("+") ? "+" : "");
          },
        });
      });
    }
  }, [statsInView]);

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main className="bg-surface">
        {/* Hero */}
        <section className="relative h-[70vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/projects/about-detail.jpg"
              alt="Architectural detail"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="relative z-10 h-full flex items-end px-6 md:px-20 pb-16">
            <div className="max-w-7xl mx-auto w-full">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <p
                  className="text-label-caps text-white/60 mb-4"
                  style={{ letterSpacing: "0.2em" }}
                >
                  OUR PHILOSOPHY
                </p>
                <h1
                  className="text-white max-w-3xl"
                  style={{
                    fontFamily: "var(--font-headline)",
                    fontSize: "clamp(36px, 5vw, 64px)",
                    fontWeight: 400,
                    lineHeight: 1.1,
                  }}
                >
                  Architecture that breathes, endures, and inspires.
                </h1>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="px-6 md:px-20 py-20 md:py-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5"
            >
              <span className="text-label-caps text-on-surface-variant block mb-8">
                WHO WE ARE
              </span>
              <h2 className="text-headline-md mb-8 leading-snug">
                The void is as vital as the structure. We believe in
                architecture that breathes.
              </h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="md:col-span-6 md:col-start-7"
            >
              <p className="text-body-lg text-on-surface-variant mb-8">
                Founded by Vatsal Acharya, our practice is rooted in the pursuit
                of essentialism. Based in Ahmedabad and working across India, we
                approach every project as an opportunity to create spaces that
                transcend their function.
              </p>
              <p className="text-body-lg text-on-surface-variant">
                By stripping away the superfluous, we reveal the soul of a
                space. Every line is intentional, every material is chosen for
                its longevity, and every project is a dialogue between site and
                light.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section ref={statsRef} className="px-6 md:px-20 py-16 bg-surface-container-low">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center"
              >
                <p
                  ref={(el) => {
                    counterRefs.current[i] = el;
                  }}
                  className="text-primary mb-2"
                  style={{
                    fontFamily: "var(--font-headline)",
                    fontSize: "56px",
                    fontWeight: 400,
                  }}
                >
                  {statsInView ? "0" : stat.value}
                </p>
                <p className="text-label-caps text-on-surface-variant">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="px-6 md:px-20 py-20 md:py-32">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <span className="text-label-caps text-on-surface-variant block mb-4">
                OUR VALUES
              </span>
              <h2 className="text-headline-md">
                Principles that guide every decision.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="border-t border-outline/10 py-10 pr-12"
                >
                  <p
                    className="text-on-surface-variant mb-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                    }}
                  >
                    0{i + 1}
                  </p>
                  <h3
                    className="text-headline-md mb-4"
                    style={{ fontSize: "24px" }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant max-w-md">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-20 py-20 md:py-32 bg-primary text-on-primary text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="mb-8 italic"
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 400,
              }}
            >
              Let&apos;s create something timeless together.
            </h2>
            <Link
              href="/contact"
              className="inline-block text-label-caps border border-white/30 px-12 py-4 text-white hover:bg-white hover:text-black transition-all duration-500"
            >
              START A CONVERSATION
            </Link>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
