import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { LOCATIONS } from "../data/content";

export default function LocationSection() {
  return (
    <section id="locations" className="relative py-28 md:py-36 px-6 md:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="FIND YOUR STAR" title="Three cities. One standard." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {LOCATIONS.map((loc, i) => (
          <motion.div
            key={loc.city}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative border border-espresso-700 hover:border-coffee-700 overflow-hidden group transition-colors duration-400"
          >
            <div className="relative h-40 bg-gradient-to-br from-coffee-700/60 via-espresso-900 to-espresso-black flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(217,168,87,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(217,168,87,0.15) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <MapPin className="relative w-7 h-7 text-gold-400 group-hover:scale-110 transition-transform duration-400" strokeWidth={1.5} />
            </div>
            <div className="p-6">
              <h4 className="font-display text-xl">STAR Breweries — {loc.city}</h4>
              <p className="font-mono text-[11px] tracking-[0.1em] text-muted mt-2">{loc.area.toUpperCase()}</p>
              <p className="text-sm text-cream-200/80 mt-3">Open today · {loc.hours}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="inline-flex items-center gap-1 mt-5 font-mono text-[11px] tracking-[0.14em] text-gold-400 hover:text-cream-100"
              >
                GET DIRECTIONS <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
