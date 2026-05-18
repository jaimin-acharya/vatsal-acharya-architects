"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { siteConfig } from "@/data";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().optional(),
  vision: z.string().min(10, "Please describe your vision (min 10 characters)"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      projectType: "Residential",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Form submitted:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <ScrollProgress />
      <Navigation />

      <main className="bg-surface min-h-screen">
        <section className="pt-32 pb-20 md:pb-32 px-6 md:px-20">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-20"
            >
              <span
                className="text-label-caps text-on-surface-variant mb-4 block"
                style={{ letterSpacing: "0.15em" }}
              >
                GET IN TOUCH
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
                Let&apos;s build something meaningful together.
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-xl">
                We take on a limited number of projects each year to ensure
                every space receives the meticulous attention it deserves.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:col-span-7"
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-20 flex flex-col items-center gap-4 text-center"
                  >
                    <CheckCircle size={48} className="text-primary" />
                    <p className="text-headline-md">Thank you!</p>
                    <p className="text-body-md text-on-surface-variant">
                      We&apos;ll be in touch within 48 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="text-label-caps block mb-2">
                          FULL NAME
                        </label>
                        <input
                          {...register("name")}
                          type="text"
                          placeholder="John Doe"
                          className="form-input-minimal"
                        />
                        {errors.name && (
                          <p className="text-error text-xs mt-2">
                            {errors.name.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="text-label-caps block mb-2">
                          EMAIL ADDRESS
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="john@example.com"
                          className="form-input-minimal"
                        />
                        {errors.email && (
                          <p className="text-error text-xs mt-2">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="text-label-caps block mb-2">
                          PHONE (OPTIONAL)
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="form-input-minimal"
                        />
                      </div>
                      <div>
                        <label className="text-label-caps block mb-2">
                          PROJECT TYPE
                        </label>
                        <select
                          {...register("projectType")}
                          className="form-input-minimal appearance-none cursor-pointer"
                        >
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="Hospitality">Hospitality</option>
                          <option value="Interior Design">
                            Interior Design
                          </option>
                          <option value="Renovation">Renovation</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-label-caps block mb-2">
                        ESTIMATED BUDGET (OPTIONAL)
                      </label>
                      <select
                        {...register("budget")}
                        className="form-input-minimal appearance-none cursor-pointer"
                      >
                        <option value="">Prefer not to say</option>
                        <option value="under-50L">Under ₹50 Lakh</option>
                        <option value="50L-1Cr">₹50 Lakh — ₹1 Crore</option>
                        <option value="1Cr-5Cr">₹1 Crore — ₹5 Crore</option>
                        <option value="above-5Cr">Above ₹5 Crore</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-label-caps block mb-2">
                        PROJECT VISION
                      </label>
                      <textarea
                        {...register("vision")}
                        rows={4}
                        placeholder="Tell us about your project — the site, your aspirations, and any details that matter to you..."
                        className="form-input-minimal resize-none"
                      />
                      {errors.vision && (
                        <p className="text-error text-xs mt-2">
                          {errors.vision.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="gold-fill-btn inline-flex items-center gap-3 border border-primary px-12 py-4 text-label-caps text-primary tracking-widest group disabled:opacity-50"
                    >
                      {isSubmitting ? "SUBMITTING..." : "SUBMIT INQUIRY"}
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="md:col-span-4 md:col-start-9"
              >
                <div className="space-y-10">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Mail size={18} className="text-on-surface-variant" />
                      <span className="text-label-caps">EMAIL</span>
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-body-lg text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin size={18} className="text-on-surface-variant" />
                      <span className="text-label-caps">STUDIO</span>
                    </div>
                    <p className="text-body-lg text-on-surface-variant">
                      {siteConfig.address}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Phone size={18} className="text-on-surface-variant" />
                      <span className="text-label-caps">WHATSAPP</span>
                    </div>
                    <a
                      href={siteConfig.social.whatsapp}
                      className="text-body-lg text-on-surface-variant hover:text-primary transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat with us
                    </a>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-outline/10 my-10" />

                <div>
                  <p className="text-label-caps text-on-surface-variant mb-4">
                    FOLLOW US
                  </p>
                  <div className="flex gap-6">
                    <a
                      href={siteConfig.social.instagram}
                      className="text-body-md text-on-surface-variant hover:text-primary transition-colors"
                    >
                      Instagram
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      className="text-body-md text-on-surface-variant hover:text-primary transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        <section className="relative w-full px-6 md:px-20 pb-20 md:pb-32" id="map">
          {/* Scanline overlay for GTA effect */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
            }}
          />

          {/* Map container */}
          <div
            className="w-full h-[400px] md:h-[500px] overflow-hidden rounded-sm"
            style={{
              filter:
                "grayscale(100%) invert(92%) contrast(83%) brightness(80%)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.6947808815376!2d71.8171302!3d21.519671999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be20758fb165ad3%3A0x3608e1d72b728b7e!2sVatsal%20Acharya%20Architects!5e0!3m2!1sen!2sin!4v1778783664113!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vatsal Acharya Architects — Palitana"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
