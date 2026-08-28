import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import CoffeeScene3D from "./CoffeeScene3D";
import { CUP_LABELS } from "../data/content";

const POSITIONS = [
  "top-6 left-6",
  "top-6 right-6",
  "bottom-10 left-8",
  "bottom-10 right-8",
];

export default function InteractiveCoffee() {
  const [active, setActive] = useState<string | null>(null);
  const activeLabel = CUP_LABELS.find((l) => l.key === active);

  return (
    <section className="relative py-28 md:py-36 px-6 md:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="INTERACT" title="Meet your next favorite cup." />
      <div className="relative mt-16 h-[480px] md:h-[600px] border border-espresso-700 rounded-sm overflow-hidden bg-espresso-900/40">
        <CoffeeScene3D className="w-full h-full" variant="ceramic" interactive />

        {CUP_LABELS.map((label, i) => (
          <button
            key={label.key}
            data-cursor-hover
            onClick={() => setActive(label.key)}
            className={`absolute ${POSITIONS[i]} font-mono text-[10px] tracking-[0.2em] border border-gold-400/40 text-gold-400 bg-espresso-black/50 backdrop-blur-sm px-3 py-2 hover:border-gold-400 hover:bg-gold-400/10 transition-all duration-300`}
          >
            {label.key}
          </button>
        ))}

        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-muted">
          DRAG TO EXPLORE
        </p>
      </div>

      <AnimatePresence>
        {activeLabel && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35 }}
            className="mt-6 border border-espresso-700 bg-espresso-900/60 p-6 max-w-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-display text-xl text-gold-400">{activeLabel.title}</h4>
              <button data-cursor-hover onClick={() => setActive(null)} className="font-mono text-xs text-muted hover:text-cream-100">
                CLOSE
              </button>
            </div>
            <p className="text-sm text-cream-200/80 leading-relaxed">{activeLabel.body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
