import React, { useEffect, useRef, useState } from "react";
import { useIsTouch } from "../hooks";

export default function CustomCursor() {
  const isTouch = useIsTouch();
  const dotRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (isTouch) return;
    const onMove = (e: MouseEvent) => {
      if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.("[data-cursor-hover]")) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest?.("[data-cursor-hover]")) setHovering(false);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={dotRef}
      className={`fixed top-0 left-0 pointer-events-none z-[100] rounded-full border transition-[width,height,opacity] duration-200 ease-out -translate-x-1/2 -translate-y-1/2 ${
        hovering ? "w-10 h-10 border-gold-400 bg-gold-400/10" : "w-3 h-3 border-cream-100 bg-cream-100/60"
      }`}
      style={{ mixBlendMode: "difference" }}
    />
  );
}
