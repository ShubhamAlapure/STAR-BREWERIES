import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { MENU, MenuItem as MenuItemType } from "../data/content";

function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 border-b border-espresso-700">
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-display text-lg">{item.name}</h4>
          {item.dietary && (
            <span className="font-mono text-[9px] tracking-[0.1em] border border-espresso-700 text-muted px-1.5 py-0.5">
              {item.dietary}
            </span>
          )}
        </div>
        <p className="text-muted text-sm mt-1">{item.desc}</p>
      </div>
      <span className="font-mono text-sm text-gold-400 whitespace-nowrap pt-1">₹{item.price}</span>
    </div>
  );
}

export default function MenuSection() {
  const [category, setCategory] = useState<keyof typeof MENU>("Espresso");

  return (
    <section id="menu" className="relative py-28 md:py-36 px-6 md:px-10 bg-espresso-900/60 border-y border-espresso-800">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="THE MENU" title="Everything on offer." />
        <div className="flex flex-wrap gap-2 mt-12 mb-10 font-mono text-[11px] tracking-[0.14em]">
          {Object.keys(MENU).map((cat) => (
            <button
              key={cat}
              data-cursor-hover
              onClick={() => setCategory(cat as keyof typeof MENU)}
              className={`px-4 py-2 border transition-all duration-300 ${
                category === cat
                  ? "border-gold-400 bg-gold-400/10 text-gold-400"
                  : "border-espresso-700 text-muted hover:border-coffee-700 hover:text-cream-200"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-1"
          >
            {MENU[category].map((item) => (
              <MenuItem key={item.name} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
