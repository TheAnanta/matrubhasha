"use client";
import { useState } from "react";

// Language examples showing how small changes alter meaning. These are NOT model outputs.
const SETS = [
  {
    label: "A farmer",
    forms: [
      { te: "అమ్మాను", roman: "ammānu", en: "I sold it." },
      { te: "అమ్మను", roman: "ammanu", en: "I will not sell it." },
    ],
    note: "Only the length of one vowel differs. A sale becomes a refusal.",
  },
  {
    label: "A patient",
    forms: [
      { te: "మందు వేసుకున్నాను", roman: "mandu vēsukunnānu", en: "I took the medicine." },
      { te: "మందు వేసుకోను", roman: "mandu vēsukōnu", en: "I will not take the medicine." },
    ],
    note: "The ending of one word carries both the tense and the “not”.",
  },
  {
    label: "A collection",
    forms: [
      { te: "వస్తాను", roman: "vastānu", en: "I will come." },
      { te: "వస్తారు", roman: "vastāru", en: "They will come." },
    ],
    note: "The last syllable decides who is coming.",
  },
];

export default function MeaningFlip() {
  const [set, setSet] = useState(0);
  const [form, setForm] = useState(0);
  const current = SETS[set];
  const shown = current.forms[form];

  return (
    <div className="flip">
      <div className="tabs" role="group" aria-label="Choose an example">
        {SETS.map((s, i) => (
          <button key={s.label} aria-pressed={i === set} onClick={() => { setSet(i); setForm(0); }}>
            {s.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p className={`word te ${form ? "changed" : ""}`} lang="te">{shown.te}</p>
        <p className="roman">{shown.roman}</p>
        <p className={`meaning ${form ? "changed" : ""}`}>{shown.en}</p>
      </div>
      <button className="primary" onClick={() => setForm(1 - form)}>
        {form ? "Change it back" : "Change one small part"}
      </button>
      <p className="note">{current.note}</p>
    </div>
  );
}
