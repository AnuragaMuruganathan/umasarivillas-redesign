"use client";

import { useEffect, useState } from "react";
import ResponsivePicture from "./ResponsivePicture";
import { heroImages } from "@/lib/content";

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % heroImages.length), 6500);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const image = heroImages[active];
  return (
    <div className="hero-media" aria-live="off">
      <ResponsivePicture key={image.name} name={image.name} alt={image.alt} priority sizes="100vw" />
    </div>
  );
}
