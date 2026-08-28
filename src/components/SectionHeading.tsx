import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      <p className="font-mono text-[11px] tracking-[0.3em] text-gold-400 mb-4">{eyebrow}</p>
      <h2 className={`font-display text-3xl md:text-5xl leading-tight max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
        {title}
      </h2>
    </motion.div>
  );
}
