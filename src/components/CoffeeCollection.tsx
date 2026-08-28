import React from "react";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "../data/content";

export default function CoffeeCollection() {
  return (
    <section id="our-coffee" className="relative py-28 md:py-36 px-6 md:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="THE STAR COLLECTION" title="Coffee, considered." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
