"use client";
import { useEffect, useState } from "react";

// Side navigation showing which part of the story the reader is in.
export default function StoryNav({ scenes, label }: { scenes: [string, string][]; label: string }) {
  const [active, setActive] = useState(scenes[0][0]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    scenes.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [scenes]);

  return (
    <nav className="story-nav" aria-label={label}>
      {scenes.map(([id, label], i) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "step" : undefined}>
          <span className="num">{i + 1}</span>
          <span className="label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
