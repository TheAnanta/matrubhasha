"use client";
import { useState } from "react";

const KINDS = {
  problem: "Tell us a problem",
  voice: "Contribute your voice",
  support: "Support or partner",
};

export default function ShareForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setStatus("Sending…");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (res.ok) {
        form.reset();
        setStatus("Thank you. We have received it.");
      } else {
        setStatus(data.error);
      }
    } catch {
      setStatus("Could not send. Check your connection and try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit}>
      <label>
        I want to
        <select name="kind">
          {Object.entries(KINDS).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </label>
      <label>
        Name
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label>
        Phone or email, so we can reply
        <input name="contact" required maxLength={150} />
      </label>
      <label>
        District or town
        <input name="place" maxLength={100} />
      </label>
      <label>
        <span>Your message <span className="te" lang="te">(తెలుగులో కూడా రాయవచ్చు)</span></span>
        <textarea name="message" required rows={5} maxLength={3000} />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>
          I am 18 or older. Matrubhasha may store these details and contact me about this project.
          Nothing I write will be published without asking me first.
        </span>
      </label>
      <button className="primary" disabled={busy}>Send</button>
      <p role="status">{status}</p>
    </form>
  );
}
