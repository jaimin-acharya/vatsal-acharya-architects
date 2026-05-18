"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Project } from "@/types";
import { projects } from "@/data";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { useState, useCallback, useEffect } from "react";

export default function ProjectDetailClient({
  project,
}: {
  project: Project;
}) {
  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Only show remaining images (skip hero which is images[0])
  const galleryImages = project.images.slice(1);

  const nextSlide = useCallback(() => {
    setCarouselIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevSlide = useCallback(() => {
    setCarouselIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, [galleryImages.length]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const lightboxNext = useCallback(() => {
    setLightboxIndex((prev) => (prev + 1) % project.images.length);
  }, [project.images.length]);

  const lightboxPrev = useCallback(() => {
    setLightboxIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  }, [project.images.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") lightboxNext();
      else if (e.key === "ArrowLeft") lightboxPrev();
      else if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, lightboxNext, lightboxPrev]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main>
        {/* ── Cinematic Hero ── */}
        <section className="relative h-screen w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
          </div>

          {/* Content overlay — bottom aligned */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 md:px-20 pb-12 md:pb-16">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-3xl"
                >
                  <p
                    className="text-label-caps text-white/70 mb-4"
                    style={{ letterSpacing: "0.2em" }}
                  >
                    {project.location}
                  </p>
                  <h1
                    className="text-white leading-[1.05]"
                    style={{
                      fontFamily: "var(--font-headline)",
                      fontSize: "clamp(40px, 6vw, 72px)",
                      fontWeight: 400,
                    }}
                  >
                    {project.title}
                  </h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex gap-12 md:gap-16 shrink-0"
                >
                  <div>
                    <p className="text-label-caps text-white/50 mb-2">
                      Category
                    </p>
                    <p
                      className="text-white text-lg"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {project.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-label-caps text-white/50 mb-2">Year</p>
                    <p
                      className="text-white text-lg"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {project.year}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-28 left-6 md:left-20 z-10"
          >
            <Link
              href="/projects"
              className="text-label-caps text-white/70 hover:text-white transition-colors inline-flex items-center gap-2 group"
            >
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-1"
              />
              All Projects
            </Link>
          </motion.div>
        </section>

        {/* ── Project Description + Specifications ── */}
        <section className="px-6 md:px-20 py-20 md:py-32 bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            {/* Left — Specifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-4"
            >
              <span className="text-label-caps text-on-surface-variant block mb-6">
                ABOUT THE PROJECT
              </span>
              <div className="space-y-4">
                <div className="flex justify-between border-b border-outline/10 pb-4">
                  <span className="text-label-caps text-on-surface-variant">
                    Location
                  </span>
                  <span className="text-body-md">{project.location}</span>
                </div>
                <div className="flex justify-between border-b border-outline/10 pb-4">
                  <span className="text-label-caps text-on-surface-variant">
                    Year
                  </span>
                  <span className="text-body-md">{project.year}</span>
                </div>
                <div className="flex justify-between border-b border-outline/10 pb-4">
                  <span className="text-label-caps text-on-surface-variant">
                    Category
                  </span>
                  <span className="text-body-md">{project.category}</span>
                </div>
                {/* Specifications from data */}
                {Object.entries(project.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between border-b border-outline/10 pb-4"
                  >
                    <span className="text-label-caps text-on-surface-variant">
                      {key}
                    </span>
                    <span className="text-body-md">{value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Description + Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="md:col-span-7 md:col-start-6"
            >
              <p
                className="text-on-surface-variant leading-relaxed mb-12"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "20px",
                  lineHeight: 1.8,
                }}
              >
                {project.fullDescription}
              </p>

              {/* Additional Details */}
              {project.additionalDetails.length > 0 && (
                <div>
                  <span className="text-label-caps text-on-surface-variant block mb-6">
                    KEY FEATURES
                  </span>
                  <ul className="space-y-4">
                    {project.additionalDetails.map((detail, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex items-start gap-4"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0"
                          aria-hidden
                        />
                        <span
                          className="text-on-surface-variant"
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "17px",
                            lineHeight: 1.6,
                          }}
                        >
                          {detail}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* ── Image Carousel ── */}
        {galleryImages.length > 0 && (
          <section className="px-6 md:px-20 pb-12 md:pb-20 bg-surface">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between mb-8"
              >
                <span className="text-label-caps text-on-surface-variant">
                  PROJECT GALLERY
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-label-caps text-on-surface-variant mr-2">
                    {carouselIndex + 1} / {galleryImages.length}
                  </span>
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 border border-outline/20 flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 border border-outline/20 flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>

              {/* Carousel viewport */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 cursor-pointer"
                    onClick={() => openLightbox(carouselIndex + 1)}
                  >
                    <Image
                      src={galleryImages[carouselIndex]}
                      alt={`${project.title} — Image ${carouselIndex + 2}`}
                      fill
                      className="object-cover"
                      sizes="100vw"
                      quality={85}
                    />
                    {/* Hover overlay with zoom hint */}
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white/0 hover:text-white/80 text-label-caps transition-colors duration-300">
                        Click to expand
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Thumbnail strip */}
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {galleryImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCarouselIndex(i)}
                    className={`relative shrink-0 w-20 h-14 md:w-28 md:h-20 overflow-hidden transition-all duration-300 ${
                      i === carouselIndex
                        ? "ring-2 ring-accent opacity-100"
                        : "opacity-40 hover:opacity-70"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="120px"
                      quality={40}
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Full Gallery Grid ── */}
        <section className="px-6 md:px-20 pb-20 md:pb-32 bg-surface">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="text-label-caps text-on-surface-variant">
                ALL VIEWS
              </span>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.images.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.08, duration: 0.7 }}
                  className="relative aspect-[16/10] overflow-hidden border border-primary/5 group cursor-pointer"
                  onClick={() => openLightbox(i)}
                >
                  <Image
                    src={img}
                    alt={`${project.title} — Image ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={85}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-white/0 group-hover:border-white/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <ArrowUpRight size={18} className="text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Project Navigation ── */}
        <section className="px-6 md:px-20 py-16 bg-surface border-t border-outline/10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-8">
            <Link 
              href={`/projects/${prevProject.id}`} 
              className="group flex items-center gap-4 hover:opacity-70 transition-opacity w-full sm:w-auto"
            >
              <div className="w-10 h-10 shrink-0 rounded-full border border-outline/20 flex items-center justify-center group-hover:border-primary transition-colors">
                <ArrowLeft size={18} />
              </div>
              <div>
                <p className="text-label-caps text-on-surface-variant mb-1">PREVIOUS PROJECT</p>
                <p className="text-body-lg" style={{ fontFamily: "var(--font-headline)" }}>{prevProject.title}</p>
              </div>
            </Link>

            <Link 
              href="/projects" 
              className="text-label-caps custom-underline text-on-surface-variant hover:text-primary transition-colors hidden md:block"
            >
              ALL PROJECTS
            </Link>

            <Link 
              href={`/projects/${nextProject.id}`} 
              className="group flex items-center gap-4 hover:opacity-70 transition-opacity w-full sm:w-auto justify-end text-right"
            >
              <div>
                <p className="text-label-caps text-on-surface-variant mb-1">NEXT PROJECT</p>
                <p className="text-body-lg" style={{ fontFamily: "var(--font-headline)" }}>{nextProject.title}</p>
              </div>
              <div className="w-10 h-10 shrink-0 rounded-full border border-outline/20 flex items-center justify-center group-hover:border-primary transition-colors">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </section>
      </main>

      {/* ── Fullscreen Lightbox ── */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={20} className="text-white" />
            </button>

            {/* Counter */}
            <div className="absolute top-8 left-8 z-10">
              <span className="text-label-caps text-white/60">
                {lightboxIndex + 1} / {project.images.length}
              </span>
            </div>

            {/* Nav buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                lightboxPrev();
              }}
              className="absolute left-4 md:left-8 z-10 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} className="text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                lightboxNext();
              }}
              className="absolute right-4 md:right-8 z-10 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={24} className="text-white" />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative w-[90vw] h-[80vh] md:w-[85vw] md:h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={project.images[lightboxIndex]}
                  alt={`${project.title} — Full view ${lightboxIndex + 1}`}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  quality={95}
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
