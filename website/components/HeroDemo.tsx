"use client";
import { useEffect, useState } from "react";
import type { Dict } from "../lib/i18n";

// A scripted illustration of a mishearing, not a real model output.
const STEPS = ["speak", "listen", "heard", "wrong"] as const;
const DURATION = { speak: 2200, listen: 1400, heard: 1300, wrong: 3200 };

export default function HeroDemo({ t }: { t: Dict["demo"] }) {
  const [i, setI] = useState(0);
  const step = STEPS[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(3);
      return;
    }
    const t = setTimeout(() => setI((i + 1) % STEPS.length), DURATION[step]);
    return () => clearTimeout(t);
  }, [i, step]);

  return (
    <figure className={`demo is-${step}`} aria-label={t.label}>
      <div className="bubble person">
        <span className="who">{t.says}</span>
        <span className="te" lang="te">అమ్మాను</span>
        <span className="gloss">{t.said}</span>
      </div>

      <div className="wave" aria-hidden="true">
        {Array.from({ length: 28 }, (_, n) => (
          <span key={n} style={{ animationDelay: `${(n % 7) * -0.13}s`, height: `${30 + ((n * 37) % 70)}%` }} />
        ))}
      </div>

      <div className="bubble machine">
        <span className="who">{t.writes}</span>
        <span className="te" lang="te">
          అమ్<mark>మ</mark>ను
        </span>
        <span className="gloss">{t.heard}</span>
      </div>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
