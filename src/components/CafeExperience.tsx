import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CafeExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative h-[70vh] overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-coffee-700 via-espresso-900 to-espresso-black"
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(217,168,87,0.25), transparent 40%), radial-gradient(circle at 80% 70%, rgba(193,122,61,0.2), transparent 45%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso-black via-espresso-black/40 to-espresso-black/60" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <p className="font-mono text-[11px] tracking-[0.3em] text-gold-400 mb-4">THE CAFÉ</p>
        <h2 className="font-display text-4xl md:text-6xl">Your daily escape.</h2>
        <p className="text-cream-200/80 mt-4 max-w-md">Come for the coffee. Stay for the atmosphere.</p>
        <a
          href="/locations"
          data-cursor-hover
          className="inline-flex items-center gap-2 mt-8 border border-coffee-700 hover:border-gold-400 px-7 py-3.5 text-[12px] font-mono tracking-[0.18em] transition-all duration-300 hover:bg-gold-400/5"
        >
          VISIT STAR BREWERIES
        </a>
      </div>
    </section>
  );
}
