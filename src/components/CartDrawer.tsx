import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, updateQty, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-espresso-900 border-l border-espresso-700 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-espresso-700">
              <h3 className="font-display text-xl">Your Cart</h3>
              <button data-cursor-hover onClick={closeCart} aria-label="Close cart">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {items.length === 0 && <p className="text-muted text-sm">Your cart is empty — add something from the collection.</p>}
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display">{item.name}</p>
                    <p className="font-mono text-xs text-muted mt-1">₹{item.price} each</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button data-cursor-hover onClick={() => updateQty(item.id, -1)} className="p-1 border border-espresso-700 hover:border-gold-400">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-sm w-4 text-center">{item.qty}</span>
                      <button data-cursor-hover onClick={() => updateQty(item.id, 1)} className="p-1 border border-espresso-700 hover:border-gold-400">
                        <Plus className="w-3 h-3" />
                      </button>
                      <button data-cursor-hover onClick={() => removeItem(item.id)} className="ml-2 text-[10px] font-mono text-muted-dark hover:text-gold-400 tracking-[0.1em]">
                        REMOVE
                      </button>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-gold-400">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <div className="px-6 py-6 border-t border-espresso-700">
              <div className="flex justify-between font-mono text-sm mb-1">
                <span className="text-muted">SUBTOTAL</span>
                <span className="text-cream-100">₹{subtotal}</span>
              </div>
              <p className="text-[10px] text-muted-dark font-mono mb-5">Taxes & delivery calculated at checkout.</p>
              <button
                data-cursor-hover
                disabled={items.length === 0}
                className="w-full bg-cream-100 disabled:bg-espresso-700 disabled:text-muted-dark text-espresso-900 py-3.5 text-[12px] font-mono tracking-[0.18em] hover:bg-gold-400 transition-all duration-300 disabled:cursor-not-allowed"
              >
                CHECKOUT
              </button>
              <button data-cursor-hover onClick={closeCart} className="w-full text-center mt-3 text-[11px] font-mono text-muted hover:text-cream-100 tracking-[0.14em]">
                CONTINUE SHOPPING
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
