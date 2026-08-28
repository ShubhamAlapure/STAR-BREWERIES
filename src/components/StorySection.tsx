import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, MapPin, Activity, Wind } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { STORY } from "../data/content";

// Card entrance vectors for "flying in with a breeze of air"
const cardBreezeVariants = [
  // Card 1: Flies in from bottom-left with negative rotation & blur
  {
    initial: { opacity: 0, x: -100, y: 140, rotate: -12, scale: 0.75, filter: "blur(16px)" },
    animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" },
  },
  // Card 2: Sweeps from lower center-left with slight tilt & blur
  {
    initial: { opacity: 0, x: -40, y: 160, rotate: -5, scale: 0.75, filter: "blur(16px)" },
    animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" },
  },
  // Card 3: Sweeps from lower center-right with slight opposite tilt & blur
  {
    initial: { opacity: 0, x: 40, y: 160, rotate: 5, scale: 0.75, filter: "blur(16px)" },
    animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" },
  },
  // Card 4: Flies in from bottom-right with positive rotation & blur
  {
    initial: { opacity: 0, x: 100, y: 140, rotate: 12, scale: 0.75, filter: "blur(16px)" },
    animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" },
  },
];

export default function StorySection() {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number | null>(null);

  const activeStage = selectedStageIndex !== null ? STORY[selectedStageIndex] : null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedStageIndex !== null) {
      setSelectedStageIndex((selectedStageIndex + 1) % STORY.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedStageIndex !== null) {
      setSelectedStageIndex((selectedStageIndex - 1 + STORY.length) % STORY.length);
    }
  };

  return (
    <section id="experience" className="relative py-28 md:py-36 px-6 md:px-10 max-w-7xl mx-auto overflow-hidden">
      {/* Ambient Wind / Breeze Light Trails in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          whileInView={{ x: "200%", opacity: [0, 1, 0] }}
          viewport={{ once: false }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatDelay: 4 }}
          className="absolute top-1/3 left-0 w-3/4 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent transform -rotate-3"
        />
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          whileInView={{ x: "200%", opacity: [0, 0.8, 0] }}
          viewport={{ once: false }}
          transition={{ duration: 4, delay: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
          className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-cream-100/40 to-transparent transform rotate-2"
        />
      </div>

      <SectionHeading eyebrow="FROM BEAN TO BREW" title="Four stages. One craft." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {STORY.map((s, i) => {
          const breeze = cardBreezeVariants[i % cardBreezeVariants.length];

          return (
            <motion.div
              key={s.n}
              initial={breeze.initial}
              whileInView={breeze.animate}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 14,
                mass: 0.9,
                delay: i * 0.22, // Sequentially flying in one by one like a breeze
              }}
              whileHover={{
                y: -12,
                scale: 1.03,
                rotate: i % 2 === 0 ? 1 : -1,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              onClick={() => setSelectedStageIndex(i)}
              data-cursor-hover
              className="group relative h-96 rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-gold-400/70 shadow-2xl transition-colors duration-500 hover:shadow-[0_25px_50px_rgba(212,175,55,0.22)]"
            >
              {/* 4K Background Image with smooth zoom */}
              <img
                src={s.img}
                alt={s.k}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Glossy gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 group-hover:via-black/20 transition-all duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-b ${s.c} opacity-30 group-hover:opacity-10 transition-opacity duration-500`} />

              {/* Glossy Shimmer Sweep Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
              </div>

              {/* Card Content */}
              <div className="relative h-full flex flex-col justify-between p-6 z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-gold-400 font-bold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gold-400/30">
                    STAGE {s.n}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-110 bg-gold-400 text-black p-2 rounded-full shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <p className="font-mono text-xs tracking-[0.25em] text-gold-400 font-semibold">{s.k}</p>
                  </div>
                  <h3 className="font-display text-xl leading-snug text-cream-100 group-hover:text-gold-300 transition-colors">
                    {s.h}
                  </h3>

                  <p className="mt-3 text-xs text-cream-200/70 opacity-0 group-hover:opacity-100 transition-all duration-300 line-clamp-2">
                    {s.details?.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gold-400/90 group-hover:text-gold-300">
                    <span className="flex items-center gap-1">
                      <Wind className="w-3 h-3 text-gold-400/80 animate-pulse" />
                      TAP TO EXPLORE
                    </span>
                    <span>↗</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Modal Inspector */}
      <AnimatePresence>
        {activeStage && selectedStageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStageIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 15, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-espresso-black border border-gold-400/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Modal Image Column */}
              <div className="relative md:w-1/2 min-h-[280px] md:min-h-[480px] overflow-hidden">
                <img
                  src={activeStage.img}
                  alt={activeStage.k}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-black via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-espresso-black" />
                <div className="absolute top-4 left-4 font-mono text-xs font-bold tracking-widest text-gold-400 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-gold-400/40">
                  4K CRAFT PREVIEW · STAGE {activeStage.n}
                </div>
              </div>

              {/* Modal Details Column */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs tracking-[0.3em] text-gold-400 font-semibold flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      {activeStage.k} STAGE
                    </span>
                    <button
                      onClick={() => setSelectedStageIndex(null)}
                      className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-cream-100 transition-colors"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="font-display text-2xl md:text-3xl text-cream-100 leading-tight">
                    {activeStage.h}
                  </h2>

                  <p className="font-mono text-xs text-gold-400/90 mt-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {activeStage.details?.location}
                  </p>

                  <p className="text-sm text-cream-200/80 mt-4 leading-relaxed">
                    {activeStage.details?.description}
                  </p>

                  {/* Craft Metrics Grid */}
                  <div className="mt-6">
                    <h4 className="font-mono text-[11px] tracking-[0.2em] text-gold-400 mb-3 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" />
                      CRAFT METRICS & SPECIFICATIONS
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {activeStage.details?.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="bg-white/5 border border-white/10 rounded-lg p-3 hover:border-gold-400/40 transition-colors"
                        >
                          <span className="block font-mono text-[10px] text-cream-200/60 uppercase">{m.label}</span>
                          <span className="block font-mono text-sm font-semibold text-gold-300 mt-1">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Navigation Footer */}
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-cream-200 hover:text-gold-400 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    PREVIOUS
                  </button>
                  <span className="font-mono text-xs text-gold-400/70">
                    {selectedStageIndex + 1} / {STORY.length}
                  </span>
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-cream-200 hover:text-gold-400 transition-colors"
                  >
                    NEXT
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
