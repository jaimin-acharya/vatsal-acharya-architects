"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { stats } from "@/data";
import { gsap } from "gsap";

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.15 });
  const counterRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    if (isInView) {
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
  }, [isInView]);

  return (
    <section
      ref={ref}
      className="py-20 md:py-40 px-5 md:px-20 bg-surface"
      id="about"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-7xl mx-auto">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="
    md:col-span-6
    relative
    group
    overflow-hidden
    border border-primary/10
    shadow-xl
    bg-black/5
  "
        >
          <Image
            src="/projects/about-detail.jpg"
            alt="Architectural Detail — intersection of raw concrete and warm oak paneling"
            width={800}
            height={1000}
            quality={90}
            priority
            className="
      w-full
      aspect-[4/5]
      object-cover
      transition-transform
      duration-1000
      ease-out
      group-hover:scale-105
    "
          />

          {/* Optional gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 md:col-start-8 py-10"
        >
          <span className="text-label-caps text-secondary mb-8 block">
            PHILOSOPHY
          </span>
          <h2 className="text-headline-md mb-8 leading-snug">
            The void is as vital as the structure. We believe in architecture
            that breathes.
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-12">
            Our practice is rooted in the pursuit of essentialism. By stripping
            away the superfluous, we reveal the soul of a space. Every line is
            intentional, every material is chosen for its longevity, and every
            project is a dialogue between site and light.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-outline/10">
            {stats.map((stat, i) => (
              <div key={stat.label}>
                <p
                  ref={(el) => {
                    counterRefs.current[i] = el;
                  }}
                  className="text-headline-md text-primary mb-1"
                >
                  {isInView ? "0" : stat.value}
                </p>
                <p className="text-label-caps text-[10px] text-on-surface-variant uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
