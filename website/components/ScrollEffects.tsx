"use client";
import { useEffect } from "react";

// Reveals .reveal elements as they enter, and exposes scroll position to CSS
// as --scroll (pixels) and --progress (0 to 1) for the progress bar and badge.
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", String(scrollY));
      root.style.setProperty("--progress", String(max > 0 ? scrollY / max : 0));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);
  return null;
}
