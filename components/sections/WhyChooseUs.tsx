"use client";

import { motion } from "framer-motion";
import { whyChooseUs } from "@/lib/data";
import {
  Sparkles,
  Zap,
  Shield,
  Users,
  Package,
  Heart,
} from "lucide-react";

const iconMap: Record<string, any> = {
  Sparkles,
  Zap,
  Shield,
  Users,
  Package,
  Heart,
};

export function WhyChooseUs() {
  return (
    <section id="why" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Why Choose Luxe Optics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience excellence in every pair of glasses, from selection to service
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="h-full p-8 rounded-lg bg-card border border-border transition-all duration-300 hover:border-accent hover:shadow-lg">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>

                  {/* Accent Line */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent rounded-full transition-all duration-300 group-hover:w-full" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
