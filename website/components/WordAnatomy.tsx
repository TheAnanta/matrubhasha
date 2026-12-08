"use client";
import { useState } from "react";
import type { Dict } from "../lib/i18n";

// A language example, not a model output.
const PARTS = ["అమ్మ", "లేక", "పోయా", "ను"];

export default function WordAnatomy({ t }: { t: Dict["anatomy"] }) {
  const [on, setOn] = useState(1);
  return (
    <div className="anatomy">
      <p className="te whole" lang="te">అమ్మలేకపోయాను</p>
      <p className="translation">{t.translation}</p>
      <div className="parts" role="group" aria-label={t.label}>
        {PARTS.map((part, i) => (
          <button key={part} aria-pressed={i === on} onClick={() => setOn(i)}>
            <span className="te" lang="te">{part}</span>
            <small>{t.parts[i].gloss}</small>
          </button>
        ))}
      </div>
      <p className="why" aria-live="polite">{t.parts[on].why}</p>
    </div>
  );
}
