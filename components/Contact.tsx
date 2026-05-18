"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="py-20 md:py-40 px-5 md:px-20 bg-surface border-t border-outline/5"
      id="contact"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2
          className="text-headline-md md:text-headline-lg mb-8 italic"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Interested in collaborating?
        </h2>
        <p className="text-body-lg text-on-surface-variant mb-12">
          We take on a limited number of projects each year to ensure every
          space receives the meticulous attention it deserves.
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
  );
}
