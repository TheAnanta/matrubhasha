"use client";
import { useState } from "react";
import type { Dict } from "../lib/i18n";

export default function ShareForm({ t, errors }: { t: Dict["share"]; errors: Dict["errors"] }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setStatus(t.sending);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (res.ok) {
        form.reset();
        setStatus(t.thanks);
      } else {
        setStatus(errors[data.error] ?? errors.server);
      }
    } catch {
      setStatus(errors.network);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit}>
      <label>
        {t.wantTo}
        <select name="kind">
          {Object.entries(t.kinds).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </label>
      <label>
        {t.name}
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label>
        {t.contact}
        <input name="contact" required maxLength={150} />
      </label>
      <label>
        {t.place}
        <input name="place" maxLength={100} />
      </label>
      <label>
        <span>{t.message} <span className="te" lang={t.hintLang}>{t.messageHint}</span></span>
        <textarea name="message" required rows={5} maxLength={3000} />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>{t.consent} <a href="/privacy" target="_blank">{t.policyLink}</a></span>
      </label>
      <button className="primary" disabled={busy}>{t.send}</button>
      <p role="status">{status}</p>
    </form>
  );
}
