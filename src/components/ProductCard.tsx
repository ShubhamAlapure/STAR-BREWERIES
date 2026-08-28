import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Product } from "../data/content";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      data-cursor-hover
      className="group relative border border-espresso-700 hover:border-coffee-700 p-8 flex flex-col justify-between min-h-[260px] overflow-hidden transition-all duration-400 hover:-translate-y-1"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-caramel-500/0 to-caramel-500/0 group-hover:from-caramel-500/10 group-hover:to-transparent transition-all duration-500" />
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-xs text-muted-dark">{product.code}</span>
        <span className="font-mono text-sm text-gold-400">₹{product.price}</span>
      </div>
      <div className="relative mt-6">
        <h3 className="font-display text-2xl group-hover:translate-x-1 transition-transform duration-400">{product.name}</h3>
        <p className="font-mono text-[11px] tracking-[0.1em] text-muted mt-2">{product.tags}</p>
        <p className="text-sm text-cream-200/80 mt-3 leading-relaxed max-w-sm">{product.desc}</p>
      </div>
      <button
        onClick={handleAdd}
        className="relative mt-6 self-start inline-flex items-center gap-2 border border-coffee-700 group-hover:border-gold-400 px-5 py-2.5 text-[11px] font-mono tracking-[0.14em] transition-all duration-300 hover:bg-gold-400/10"
      >
        {justAdded ? "ADDED ✓" : "ADD TO CART"}
        {!justAdded && <ArrowRight className="w-3 h-3" />}
      </button>
    </motion.div>
  );
}
