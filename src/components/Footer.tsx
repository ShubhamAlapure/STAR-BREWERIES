import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Coffee, Instagram, Facebook, Twitter, Linkedin, ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer className="relative px-6 md:px-10 pt-20 pb-10 border-t border-espresso-800">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display text-xl tracking-[0.1em] mb-3">
            <Coffee className="w-5 h-5 text-gold-400" strokeWidth={1.5} /> STAR BREWERIES
          </div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted">BREWED BEYOND ORDINARY.</p>
          <div className="flex gap-4 mt-6">
            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" data-cursor-hover className="p-2 border border-espresso-800 hover:border-gold-400 hover:text-gold-400 transition-colors">
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-gold-400 mb-4">NAVIGATE</p>
          <ul className="space-y-2 text-sm text-muted">
            {[
              { l: "Home", to: "/" },
              { l: "Coffee", to: "/coffee" },
              { l: "Menu", to: "/menu" },
              { l: "About", to: "/about" },
              { l: "Locations", to: "/locations" },
              { l: "Contact", to: "/contact" },
            ].map((n) => (
              <li key={n.l}>
                <Link to={n.to} className="hover:text-cream-100 transition-colors">
                  {n.l}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted mt-6">hello@starbreweries.com</p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-gold-400 mb-4">GET THE LATEST BREWS</p>
          <form className="flex" onSubmit={handleSubmit}>
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-transparent border border-espresso-800 focus:border-gold-400 outline-none px-3 py-2.5 text-sm placeholder:text-muted-dark"
            />
            <button data-cursor-hover type="submit" className="border border-l-0 border-espresso-800 hover:border-gold-400 px-4 hover:text-gold-400 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {submitted && <p className="font-mono text-[10px] text-gold-400 mt-2">Subscribed — welcome to the list.</p>}
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-espresso-800 mt-14 pt-6 text-center font-mono text-[10px] tracking-[0.14em] text-muted-dark">
        © 2026 STAR BREWERIES. CRAFTED WITH ☕.
      </div>
    </footer>
  );
}
