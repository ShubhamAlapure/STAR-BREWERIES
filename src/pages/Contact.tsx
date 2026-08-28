import React, { useState } from "react";
import ContactCta from "../components/ContactCta";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-32">
      <div className="max-w-xl mx-auto px-6 md:px-10 pb-20">
        <h1 className="font-display text-4xl md:text-5xl mb-8">Send us a message.</h1>
        {sent ? (
          <p className="font-mono text-sm text-gold-400">Thanks — we'll get back to you shortly.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="font-mono text-[11px] tracking-[0.14em] text-muted">NAME</label>
              <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full mt-2 bg-transparent border border-espresso-700 focus:border-gold-400 outline-none px-3 py-3 text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="font-mono text-[11px] tracking-[0.14em] text-muted">EMAIL</label>
              <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full mt-2 bg-transparent border border-espresso-700 focus:border-gold-400 outline-none px-3 py-3 text-sm" />
            </div>
            <div>
              <label htmlFor="message" className="font-mono text-[11px] tracking-[0.14em] text-muted">MESSAGE</label>
              <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full mt-2 bg-transparent border border-espresso-700 focus:border-gold-400 outline-none px-3 py-3 text-sm resize-none" />
            </div>
            <button data-cursor-hover type="submit" className="bg-cream-100 text-espresso-900 px-7 py-3.5 text-[12px] font-mono tracking-[0.18em] hover:bg-gold-400 transition-all duration-300">
              SEND MESSAGE
            </button>
          </form>
        )}
      </div>
      <ContactCta />
    </div>
  );
}
