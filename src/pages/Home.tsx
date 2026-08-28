import React from "react";
import Hero from "../components/Hero";
import CoffeeCollection from "../components/CoffeeCollection";
import InteractiveCoffee from "../components/InteractiveCoffee";
import StorySection from "../components/StorySection";
import SignatureDrink from "../components/SignatureDrink";
import MenuSection from "../components/MenuSection";
import AboutSection from "../components/AboutSection";
import CafeExperience from "../components/CafeExperience";
import Testimonials from "../components/Testimonials";
import LocationSection from "../components/LocationSection";
import ContactCta from "../components/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <CoffeeCollection />
      <InteractiveCoffee />
      <StorySection />
      <SignatureDrink />
      <MenuSection />
      <AboutSection />
      <CafeExperience />
      <Testimonials />
      <LocationSection />
      <ContactCta />
    </>
  );
}
