"use client";
import { useEffect, useRef } from "react";

// Cloudflare Turnstile: a free, mostly invisible check that a person, not a bot,
// is sending. Shows nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set, and
// asks the visitor to tick a box only when Cloudflare is unsure.
// Each token works once, so remount this (change its `key`) after every send.

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global { interface Window { turnstile?: TurnstileApi } }

let loading: Promise<void> | null = null;
function loadScript() {
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { loading = null; reject(); };
    document.head.appendChild(s);
  });
  return loading;
}

export const turnstileEnabled = Boolean(SITE_KEY);

export default function Turnstile({ onToken, lang }: { onToken: (token: string) => void; lang: string }) {
  const box = useRef<HTMLDivElement>(null);
  const callback = useRef(onToken);
  callback.current = onToken;

  useEffect(() => {
    if (!SITE_KEY) return;
    let id: string | undefined;
    let cancelled = false;
    loadScript().then(() => {
      if (cancelled || !box.current || !window.turnstile) return;
      id = window.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        language: lang,
        appearance: "interaction-only",
        "refresh-expired": "auto",
        callback: (token: string) => callback.current(token),
        "expired-callback": () => callback.current(""),
        "error-callback": () => callback.current(""),
      });
    }).catch(() => {});
    return () => {
      cancelled = true;
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [lang]);

  return SITE_KEY ? <div ref={box} className="turnstile" /> : null;
}
