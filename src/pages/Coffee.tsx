import React from "react";
import CoffeeCollection from "../components/CoffeeCollection";
import InteractiveCoffee from "../components/InteractiveCoffee";
import SectionHeading from "../components/SectionHeading";

export default function Coffee() {
  return (
    <div className="pt-32">
      <div className="px-6 md:px-10 max-w-7xl mx-auto">
        <SectionHeading eyebrow="OUR COFFEE" title="Single-origin, small-batch, roasted with intent." align="left" />
      </div>
      <CoffeeCollection />
      <InteractiveCoffee />
    </div>
  );
}
