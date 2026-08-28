import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { TESTIMONIALS } from "../data/content";

export default function Testimonials() {
  return (
    <section className="relative py-28 md:py-36 px-6 md:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="LOVED BY COFFEE PEOPLE" title="What people are saying." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-16">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="p-8 border border-espresso-700 bg-cream-100/[0.02] backdrop-blur-sm hover:border-coffee-700 hover:-translate-y-1 transition-all duration-400"
          >
            <p className="font-display text-xl leading-snug text-cream-100">&ldquo;{t.quote}&rdquo;</p>
            <p className="font-mono text-[11px] tracking-[0.14em] text-gold-400 mt-5">
              {t.name} <span className="text-muted">— {t.role}</span>
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
