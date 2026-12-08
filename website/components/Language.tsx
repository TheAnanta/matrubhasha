"use client";
import { useEffect, useRef } from "react";

const KEY = "mb-lang";
const PATHS: Record<string, string> = { en: "/", te: "/te" };

function remember(lang: string) {
  try { localStorage.setItem(KEY, lang); } catch {}
}

// Small toggle in the header.
export function LanguageSwitch({ current, label }: { current: string; label: string }) {
  return (
    <nav className="lang-switch" aria-label={label}>
      <a href={PATHS.en} lang="en" aria-current={current === "en" ? "page" : undefined} onClick={() => remember("en")}>EN</a>
      <a href={PATHS.te} lang="te" aria-current={current === "te" ? "page" : undefined} aria-label="తెలుగు" onClick={() => remember("te")}>
        <span className="long">తెలుగు</span><span className="short" aria-hidden="true">తె</span>
      </a>
    </nav>
  );
}

// Asked once, on the first visit. Written in both languages, since we do not know yet which one the reader wants.
export function LanguageGate({ current }: { current: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let chosen: string | null = null;
    try { chosen = localStorage.getItem(KEY); } catch {}
    if (!chosen) dialog.current?.showModal();
  }, []);

  function choose(lang: string) {
    remember(lang);
    if (lang === current) dialog.current?.close();
    else window.location.assign(PATHS[lang] + window.location.hash);
  }

  return (
    <dialog ref={dialog} className="lang-gate" aria-labelledby="lang-gate-title" onCancel={() => remember(current)}>
      <p className="lang-gate-kicker" id="lang-gate-title">
        <span lang="en">Which language would you like the story in?</span>
        <span lang="te" className="te">కథను ఏ భాషలో చదవాలనుకుంటున్నారు?</span>
      </p>
      <div className="lang-options">
        <button lang="te" onClick={() => choose("te")}>
          <strong className="te">తెలుగు</strong>
          <span>తెలుగులో చదవండి</span>
        </button>
        <button lang="en" onClick={() => choose("en")}>
          <strong>English</strong>
          <span>Read in English</span>
        </button>
      </div>
      <p className="lang-gate-fine" lang="en">You can switch any time at the top of the page.</p>
    </dialog>
  );
}
