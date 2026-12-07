"use client";
import { useState } from "react";

// A language example, not a model output.
const PARTS = [
  { te: "అమ్మ", en: "sell", why: "The root. Everything else is attached to it." },
  { te: "లేక", en: "not able to", why: "Miss this and “could not” disappears." },
  { te: "పోయా", en: "it happened (past)", why: "Places it in the past." },
  { te: "ను", en: "I", why: "Says who. Another ending means another person." },
];

export default function WordAnatomy() {
  const [on, setOn] = useState(1);
  return (
    <div className="anatomy">
      <p className="te whole" lang="te">అమ్మలేకపోయాను</p>
      <p className="translation">“I could not sell it.” One word.</p>
      <div className="parts" role="group" aria-label="Parts of the word">
        {PARTS.map((p, i) => (
          <button key={p.te} aria-pressed={i === on} onClick={() => setOn(i)}>
            <span className="te" lang="te">{p.te}</span>
            <small>{p.en}</small>
          </button>
        ))}
      </div>
      <p className="why" aria-live="polite">{PARTS[on].why}</p>
    </div>
  );
}
