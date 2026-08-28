import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu as MenuIcon, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../data/content";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-espresso-black/80 backdrop-blur-md border-b border-espresso-700" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <Link to="/" data-cursor-hover className="flex items-center gap-2 font-display text-lg md:text-xl tracking-[0.1em]">
          <Coffee className="w-5 h-5 text-gold-400" strokeWidth={1.5} />
          STAR <span className="text-muted font-normal">BREWERIES</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9 font-mono text-[11px] tracking-[0.18em] text-cream-200/80">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.label}
              data-cursor-hover
              to={l.to}
              className={({ isActive }) =>
                `relative py-2 hover:text-cream-100 transition-colors group ${isActive ? "text-gold-400" : ""}`
              }
            >
              {l.label.toUpperCase()}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button data-cursor-hover onClick={openCart} aria-label="Open cart" className="relative p-2 hover:text-gold-400 transition-colors">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-400 text-espresso-900 text-[10px] font-mono w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <Link
            to="/menu"
            data-cursor-hover
            className="hidden md:inline-flex items-center gap-2 border border-coffee-700 hover:border-gold-400 px-5 py-2.5 text-[11px] font-mono tracking-[0.18em] transition-all duration-300 hover:bg-gold-400/5"
          >
            ORDER COFFEE
          </Link>
          <button data-cursor-hover className="lg:hidden p-2" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:hidden overflow-hidden bg-espresso-black/95 backdrop-blur-md"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 font-mono text-sm tracking-[0.1em]">
              {NAV_LINKS.map((l) => (
                <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)} className="py-3 border-b border-espresso-700 text-cream-200/80 hover:text-cream-100">
                  {l.label.toUpperCase()}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
