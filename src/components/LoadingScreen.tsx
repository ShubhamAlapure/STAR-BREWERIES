import React, { useEffect, useState } from "react";
import { Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => {
        const next = p + (100 - p) * 0.18 + 1.2;
        if (next >= 100) {
          clearInterval(iv);
          setTimeout(() => setVisible(false), 380);
          setTimeout(onDone, 780);
          return 100;
        }
        return next;
      });
    }, 90);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[90] bg-espresso-black flex flex-col items-center justify-center"
        >
          <div className="flex items-center gap-2 mb-6">
            <Coffee className="w-6 h-6 text-gold-400 animate-pulse" strokeWidth={1.5} />
            <span className="font-display text-2xl tracking-[0.15em]">STAR BREWERIES</span>
          </div>
          <div className="w-56 h-px bg-coffee-700 overflow-hidden">
            <div className="h-full bg-gold-400 transition-all duration-150" style={{ width: `${progress}%` }} />
          </div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-muted mt-4">
            PREPARING YOUR EXPERIENCE… {Math.floor(progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
