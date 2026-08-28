import React from "react";
import SectionHeading from "./SectionHeading";
import { useInView, useCounter } from "../hooks";

const STATS = [
  { to: 12, suffix: "+", label: "Signature Brews" },
  { to: 25, suffix: "K+", label: "Cups Served" },
  { to: 8, suffix: "", label: "Bean Origins" },
  { to: 4.9, suffix: "/5", label: "Customer Rating", decimals: 1 },
];

function Stat({ to, suffix, label, decimals = 0, active }: { to: number; suffix: string; label: string; decimals?: number; active: boolean }) {
  const val = useCounter(to, active);
  return (
    <div>
      <p className="font-display text-4xl md:text-5xl text-gold-400">
        {decimals ? val.toFixed(decimals) : Math.round(val)}
        {suffix}
      </p>
      <p className="font-mono text-[11px] tracking-[0.14em] text-muted mt-2">{label.toUpperCase()}</p>
    </div>
  );
}

export default function AboutSection() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);

  return (
    <section id="about" ref={ref} className="relative py-28 md:py-36 px-6 md:px-10 bg-espresso-900/60 border-y border-espresso-800">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading eyebrow="MORE THAN COFFEE" title="Extraordinary doesn't need to be complicated." align="left" />
          <p className="text-muted mt-6 leading-relaxed max-w-md">
            STAR Breweries was built around one simple idea — extraordinary coffee needs to be cared for, at every stage, from the farm to the final pour.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} active={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
