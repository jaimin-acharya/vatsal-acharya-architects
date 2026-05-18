"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { services } from "@/data";
import { Compass, Palette, Building2, Hammer } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  drafting_compass: <Compass size={28} />,
  design_services: <Palette size={28} />,
  location_city: <Building2 size={28} />,
  construction: <Hammer size={28} />,
};

export default function Services() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="py-20 md:py-40 px-5 md:px-20 bg-deep-bg text-white"
      id="services"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span
            className="text-label-caps text-accent mb-4 block"
            style={{ letterSpacing: "0.15em" }}
          >
            SERVICES
          </span>
          <h2 className="text-headline-lg-mobile md:text-headline-lg max-w-2xl">
            Comprehensive architectural services for every phase of your
            project.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-white/10 py-12 pr-12 group cursor-pointer transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex items-start gap-6">
                <div className="text-accent mt-1 transition-transform duration-500 group-hover:scale-110 shrink-0">
                  {iconMap[service.icon] || <Compass size={28} />}
                </div>
                <div>
                  <h3 
                    className="text-headline-md mb-4 group-hover:text-accent transition-colors duration-300"
                    style={{ fontSize: "24px" }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-body-md text-white/60 max-w-md">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
