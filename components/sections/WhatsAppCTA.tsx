"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

export function WhatsAppCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary/80">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle size={32} className="text-white" />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Need Expert Advice?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Get personalized recommendations from our eyewear specialists. Chat with us on WhatsApp for instant support.
            </p>
          </div>

          {/* CTA Button */}
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-white/90 gap-2 group"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Additional Info */}
          <p className="text-sm text-white/80">
            Available 24/7 • Response time: Usually within 2 minutes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
