import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactCta() {
  return (
    <section id="contact" className="relative py-28 md:py-36 px-6 md:px-10 text-center bg-gradient-to-b from-espresso-900/60 to-espresso-black border-t border-espresso-800">
      <p className="font-mono text-[11px] tracking-[0.35em] text-gold-400 mb-6">GET IN TOUCH</p>
      <h2 className="font-display text-4xl md:text-6xl">Let's talk coffee.</h2>
      <p className="text-muted mt-4 max-w-md mx-auto">Questions, wholesale, catering or just to say hello.</p>
      <a
        href="mailto:hello@starbreweries.com"
        data-cursor-hover
        className="inline-flex items-center gap-2 mt-10 border border-coffee-700 hover:border-gold-400 px-8 py-3.5 text-[12px] font-mono tracking-[0.18em] transition-all duration-300 hover:bg-gold-400/5"
      >
        hello@starbreweries.com <ArrowUpRight className="w-3.5 h-3.5" />
      </a>
    </section>
  );
}
