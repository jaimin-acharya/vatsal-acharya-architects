"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { gsap } from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY;
        gsap.to(imageRef.current, {
          y: scrollY * 0.3,
          duration: 0.1,
          ease: "none",
        });
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen mx-auto w-full flex flex-col justify-center items-center overflow-hidden"
      id="hero"
    >
      {/* Background Image with Parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <Image
          src="/project/hero-bg.jpeg"
          alt="Minimalist Architectural Hero — A cinematic shot of a modern concrete villa at dusk"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center brightness-75 scale-110"
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-transparent to-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-5 md:px-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-label-caps mb-6 text-white/80"
          style={{ letterSpacing: "0.3em" }}
        >
          VATSAL ACHARYA ARCHITECTS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-display-lg-mobile md:text-display-lg text-white leading-tight mb-12"
        >
          Designing Timeless Spaces with Purpose and Precision
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <a
            href="#projects"
            className="text-label-caps custom-underline text-white"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="text-label-caps bg-secondary px-10 py-4 text-white hover:bg-secondary/90 transition-all duration-500"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-label-caps text-white/50 text-[10px]">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>
    </section>
  );
}
