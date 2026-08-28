import React from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, subtotal, updateQty, removeItem } = useCart();

  return (
    <div className="pt-32 pb-24 px-6 md:px-10 max-w-3xl mx-auto min-h-[60vh]">
      <h1 className="font-display text-4xl md:text-5xl mb-10">Your Cart</h1>
      {items.length === 0 ? (
        <div>
          <p className="text-muted">Your cart is empty.</p>
          <Link to="/coffee" data-cursor-hover className="inline-flex items-center gap-2 mt-6 border border-coffee-700 hover:border-gold-400 px-6 py-3 text-[12px] font-mono tracking-[0.18em]">
            BROWSE COFFEE <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-espresso-700 pb-6">
                <div>
                  <p className="font-display text-lg">{item.name}</p>
                  <p className="font-mono text-xs text-muted mt-1">₹{item.price} each</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button data-cursor-hover onClick={() => updateQty(item.id, -1)} className="p-1 border border-espresso-700 hover:border-gold-400"><Minus className="w-3 h-3" /></button>
                    <span className="font-mono text-sm w-4 text-center">{item.qty}</span>
                    <button data-cursor-hover onClick={() => updateQty(item.id, 1)} className="p-1 border border-espresso-700 hover:border-gold-400"><Plus className="w-3 h-3" /></button>
                    <button data-cursor-hover onClick={() => removeItem(item.id)} className="ml-2 text-[10px] font-mono text-muted-dark hover:text-gold-400 tracking-[0.1em]">REMOVE</button>
                  </div>
                </div>
                <span className="font-mono text-gold-400">₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-mono mt-8 text-lg">
            <span className="text-muted">SUBTOTAL</span>
            <span>₹{subtotal}</span>
          </div>
          <button data-cursor-hover className="w-full bg-cream-100 text-espresso-900 py-4 mt-6 text-[12px] font-mono tracking-[0.18em] hover:bg-gold-400 transition-all duration-300">
            CHECKOUT
          </button>
        </>
      )}
    </div>
  );
}
