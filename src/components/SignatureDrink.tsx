import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CoffeeScene3D from "./CoffeeScene3D";

const INGREDIENTS = ["ESPRESSO", "CARAMEL", "STEAMED MILK", "DARK CHOCOLATE"];

export default function SignatureDrink() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 0.95", "center 0.35"] });
  const fillProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [fill, setFill] = useState(0);

  useMotionValueEvent(fillProgress, "change", (v) => setFill(Math.max(0, Math.min(1, v))));

  const labelOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40 px-6 md:px-10 bg-gradient-to-b from-espresso-black via-espresso-900 to-espresso-black overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-gold-400 mb-4">SIGNATURE</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">THE STAR SIGNATURE</h2>
          <p className="text-cream-200/80 mt-6 max-w-sm">
            Espresso, caramel, steamed milk and a note of dark chocolate — poured, not mixed.
          </p>
          <motion.div style={{ opacity: labelOpacity }} className="flex flex-wrap gap-2 mt-8">
            {INGREDIENTS.map((ing) => (
              <span key={ing} className="font-mono text-[10px] tracking-[0.14em] border border-espresso-700 px-3 py-1.5 text-muted">
                {ing}
              </span>
            ))}
          </motion.div>
          <a
            href="/menu"
            data-cursor-hover
            className="inline-flex items-center gap-2 mt-10 bg-cream-100 text-espresso-900 px-7 py-3.5 text-[12px] font-mono tracking-[0.18em] hover:bg-gold-400 transition-all duration-300"
          >
            TRY THE SIGNATURE <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="relative h-[420px] md:h-[560px]">
          <CoffeeScene3D className="w-full h-full" variant="ceramic" fill={fill} />
        </div>
      </div>
    </section>
  );
}
