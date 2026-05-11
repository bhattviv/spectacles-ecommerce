"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { locations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Calendar } from "lucide-react";

export function StoreLocations() {
  return (
    <section id="locations" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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
            Visit Our Stores
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience our collections in person. Visit any of our elegant boutiques
          </p>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-lg border border-border bg-card hover:border-accent transition-all duration-300 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={location.image}
                  alt={location.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">
                  {location.name}
                </h3>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex gap-3 text-sm">
                    <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{location.address}</span>
                  </div>

                  <div className="flex gap-3 text-sm">
                    <Phone size={18} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{location.phone}</span>
                  </div>

                  <div className="flex gap-3 text-sm">
                    <Clock size={18} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{location.hours}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button className="w-full gap-2 group/btn mt-4">
                  <Calendar size={16} />
                  Book Appointment
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
