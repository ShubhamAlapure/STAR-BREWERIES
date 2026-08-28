import React from "react";
import AboutSection from "../components/AboutSection";
import Testimonials from "../components/Testimonials";
import CafeExperience from "../components/CafeExperience";

export default function About() {
  return (
    <div className="pt-20">
      <AboutSection />
      <CafeExperience />
      <Testimonials />
    </div>
  );
}
