"use client";
import { useState } from "react";
import type { Dict } from "../lib/i18n";
import Turnstile, { turnstileEnabled } from "./Turnstile";

// Email sign-up for developers, funders, partners and supporters.
export default function NotifyForm({ t, errors, lang }: { t: Dict["notify"]; errors: Dict["errors"]; lang: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(e.currentTarget)), kind: "updates", lang, turnstile: token }),
      });
      const data = await res.json();
      if (res.ok) setDone(true);
      else setStatus(errors[data.error] ?? errors.server);
    } catch {
      setStatus(errors.network);
    }
    setBusy(false);
    setToken("");
    setAttempt((a) => a + 1); // each check token works once
  }

  if (done) return <p className="notify-done" role="status">{t.thanks}</p>;

  return (
    <form onSubmit={submit}>
      <p className="notify-intro">{t.intro}</p>
      <label>
        {t.email}
        <input name="email" type="email" required maxLength={150} autoComplete="email" />
      </label>
      <label>
        {t.role}
        <select name="role">
          {Object.entries(t.roles).map(([value, text]) => <option key={value} value={value}>{text}</option>)}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>{t.consent} <a href="/privacy" target="_blank">{t.policyLink}</a></span>
      </label>
      <div className="hp" aria-hidden="true">
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <Turnstile key={attempt} onToken={setToken} lang={lang === "en" ? "en" : "auto"} />
      <button className="primary" disabled={busy || (turnstileEnabled && !token)}>{t.send}</button>
      <p role="status">{status}</p>
    </form>
  );
}
