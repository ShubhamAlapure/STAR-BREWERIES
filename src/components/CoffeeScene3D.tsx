import React, { useEffect, useRef, useState } from "react";
import { CoffeeCupScene, CoffeeCupSceneOptions } from "../three/CoffeeCupScene";
import { useReducedMotion } from "../hooks";

interface Props extends CoffeeCupSceneOptions {
  className?: string;
}

/** Mounts/tears down the raw three.js scene alongside React's lifecycle, with a
 *  CSS gradient fallback if WebGL isn't available. */
export default function CoffeeScene3D({ className = "", ...opts }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CoffeeCupScene | null>(null);
  const [supported, setSupported] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    try {
      sceneRef.current = new CoffeeCupScene(el, { ...opts, reducedMotion });
    } catch {
      setSupported(false);
    }
    return () => {
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts.variant, opts.interactive]);

  useEffect(() => {
    sceneRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    if (opts.fill !== undefined) sceneRef.current?.setFill(opts.fill);
  }, [opts.fill]);

  if (!supported) {
    return (
      <div className={`${className} flex items-center justify-center`}>
        <div className="w-64 h-64 rounded-full bg-gradient-to-br from-caramel-500 via-coffee-700 to-transparent blur-2xl opacity-60" />
      </div>
    );
  }

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}
