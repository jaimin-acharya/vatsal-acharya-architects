"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { siteConfig } from "@/data";
import Link from "next/link";

export default function Footer() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="w-full px-5 md:px-20 py-20 md:py-40 grid grid-cols-1 md:grid-cols-12 gap-8 bg-surface-container-lowest border-t border-outline/10"
    >
      <div className="md:col-span-6">
        <div
          className="text-headline-md text-primary mb-6"
          style={{ fontFamily: "var(--font-headline)", fontSize: "32px" }}
        >
          {siteConfig.name}
        </div>
        <p className="text-body-md text-on-surface-variant max-w-sm mb-12">
          Crafting physical manifestations of thought and purpose. Based in
          Ahmedabad, working globally.
        </p>
        <p className="text-label-caps text-on-surface-variant">
          © {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
        </p>
      </div>

      <div className="md:col-span-2">
        <h4 className="text-label-caps text-primary mb-6">SOCIAL</h4>
        <ul className="space-y-4">
          <li>
            <a
              href={siteConfig.social.linkedin}
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={siteConfig.social.instagram}
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href={siteConfig.social.whatsapp}
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h4 className="text-label-caps text-primary mb-6">PAGES</h4>
        <ul className="space-y-4">
          <li>
            <Link
              href="/projects"
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
            >
              Portfolio
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
            >
              Philosophy
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h4 className="text-label-caps text-primary mb-6">CONTACT</h4>
        <ul className="space-y-4">
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300 break-all"
            >
              {siteConfig.email}
            </a>
          </li>
          <li>
            <a
              href="tel:+918511189224"
              className="text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
            >
              +91 8511189224
            </a>
          </li>
          <li>
            <p className="text-body-md text-on-surface-variant">
              Rajwadi Sompura Society, Palitana
            </p>
          </li>
        </ul>
      </div>
    </motion.footer>
  );
}
