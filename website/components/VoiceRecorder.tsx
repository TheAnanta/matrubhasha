"use client";
import { useEffect, useRef, useState } from "react";
import { AGES, CONSENT, GENDERS, PROMPTS } from "../lib/consent";
import type { Dict } from "../lib/i18n";
import Turnstile, { turnstileEnabled } from "./Turnstile";

const MIN_SECONDS = 10;
const MAX_SECONDS = 300;

type Phase = "idle" | "recording" | "review" | "uploading" | "done";

function pickMimeType() {
  const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];
  return types.find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t)) ?? "";
}

export default function VoiceRecorder({ t, errors, lang }: { t: Dict["recorder"]; errors: Dict["errors"]; lang: string }) {
  const consent = lang === "te" ? CONSENT.te : CONSENT.en;
  const [promptIndex, setPromptIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [recordingId, setRecordingId] = useState("");
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);

  const dialog = useRef<HTMLDialogElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stopAll = useRef<() => void>(() => {});
  const prompt = PROMPTS[promptIndex];

  useEffect(() => () => stopAll.current(), []);
  useEffect(() => () => { if (audio) URL.revokeObjectURL(audio.url); }, [audio]);

  useEffect(() => {
    if (phase === "recording" && seconds >= MAX_SECONDS) recorder.current?.stop();
  }, [phase, seconds]);

  // Step through the questions; wraps around at either end.
  function movePrompt(step: number) {
    setPromptIndex((promptIndex + step + PROMPTS.length) % PROMPTS.length);
  }

  async function start(form: HTMLFormElement) {
    setDetails(Object.fromEntries(new FormData(form)) as Record<string, string>);
    dialog.current?.close();
    setMessage("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setMessage(errors.unsupported);
      return;
    }
    let stream: MediaStream;
    try {
      // Turn off the browser's clean-up so we capture speech as it really sounds.
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch {
      setMessage(errors.mic);
      return;
    }

    const mimeType = pickMimeType();
    const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);

    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    let frame = 0;
    const meter = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
      setLevel(peak / 128);
      frame = requestAnimationFrame(meter);
    };
    meter();

    const startedAt = Date.now();
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt) / 1000)), 250);

    stopAll.current = () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      stream.getTracks().forEach((t) => t.stop());
      ctx.close();
    };

    rec.onstop = () => {
      stopAll.current();
      const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
      setAudio({ blob, url: URL.createObjectURL(blob) });
      setPhase("review");
    };

    recorder.current = rec;
    setSeconds(0);
    rec.start(1000);
    setPhase("recording");
  }

  function stop() {
    if (seconds < MIN_SECONDS) {
      setMessage(t.tooShort);
      return;
    }
    setMessage("");
    recorder.current?.stop();
  }

  function discard() {
    setToken("");
    setAudio(null);
    setSeconds(0);
    setPhase("idle");
  }

  async function submit() {
    if (!audio) return;
    setPhase("uploading");
    setMessage(t.uploading);
    const type = audio.blob.type;
    const post = (url: string, data: object) =>
      fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });

    let problem = errors.network;
    try {
      // 1. Ask for a one-time upload link.
      const start = await post("/api/recordings", {
        ...details, promptId: prompt.id, seconds, lang, turnstile: token, type, size: audio.blob.size,
      });
      const ticket = await start.json().catch(() => ({}));
      if (!start.ok) {
        problem = errors[ticket.error] ?? errors.server;
      } else {
        // 2. Send the audio straight to storage. 3. Tell the site it has arrived.
        const sent = await fetch(ticket.uploadUrl, { method: "PUT", headers: { "content-type": type }, body: audio.blob });
        const done = sent.ok ? await post("/api/recordings/complete", { id: ticket.id }) : null;
        if (done?.ok) {
          setRecordingId(ticket.id);
          setMessage("");
          setPhase("done");
          window.dispatchEvent(new Event("mb:recorded")); // refresh the live counts
          return;
        }
        problem = errors.server;
      }
    } catch {}
    setMessage(problem);
    setPhase("review");
    setToken("");
    setAttempt((a) => a + 1); // each check token works once
  }

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  if (phase === "done") {
    return (
      <div className="recorder done-state">
        <p className="big-thanks">{t.thanks}</p>
        <p>{t.doneText}</p>
        <p className="rec-id">{t.idLabel} <code>{recordingId}</code></p>
        <p className="fine">{t.keepId}</p>
        <button className="primary" onClick={() => { discard(); movePrompt(1); }}>{t.recordAnother}</button>
      </div>
    );
  }

  return (
    <div className="recorder">
      <div className="rec-head">
        <p className="rec-label">{t.label}</p>
        {/* Arrows only before recording, so a recording always matches its question. */}
        <div className="q-nav">
          {phase === "idle" && <button type="button" className="q-arrow" onClick={() => movePrompt(-1)} aria-label={t.prevQuestion}>←</button>}
          <span className="q-count">{t.question} {promptIndex + 1}<small> / {PROMPTS.length}</small></span>
          {phase === "idle" && <button type="button" className="q-arrow" onClick={() => movePrompt(1)} aria-label={t.nextQuestion}>→</button>}
        </div>
      </div>
      <div className="prompt" aria-live="polite">
        <p className="te" lang="te">{prompt.te}</p>
        {t.showEnglish && <p className="prompt-en" lang="en">{prompt.en}</p>}
      </div>

      <div className={`rec-stage is-${phase}`}>
        {phase === "recording" && (
          <div className="meter" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} style={{ transform: `scaleY(${Math.max(0.08, Math.min(1, level * 2.2 * (0.55 + ((i * 7) % 10) / 20)))})` }} />
            ))}
          </div>
        )}
        {phase === "recording" && <p className="timer"><span className="rec-dot" /> {time} <small>/ 5:00</small></p>}
        {phase === "idle" && <button className="primary mic" onClick={() => dialog.current?.showModal()}>{t.start}</button>}
        {phase === "recording" && <button className="primary mic" onClick={stop}>{t.stop}</button>}
        {(phase === "review" || phase === "uploading") && audio && (
          <>
            <audio controls src={audio.url} />
            <Turnstile key={attempt} onToken={setToken} lang={lang === "en" ? "en" : "auto"} />
            <div className="rec-actions">
              <button onClick={discard} disabled={phase === "uploading"}>{t.again}</button>
              <button className="primary" onClick={submit} disabled={phase === "uploading" || (turnstileEnabled && !token)}>{t.send}</button>
            </div>
          </>
        )}
      </div>
      <p role="status" className="rec-message">{message}</p>
      <p className="fine">{t.privacy}</p>

      <dialog ref={dialog} className="consent" aria-labelledby="consent-title">
        <form method="dialog" onSubmit={(e) => { e.preventDefault(); start(e.currentTarget); }}>
          <h3 id="consent-title">{t.dialogTitle}</h3>
          <p>{t.dialogIntro}</p>
          <div className="consent-grid">
            <label>{t.age}
              <select name="age" required defaultValue="">
                <option value="" disabled>{t.choose}</option>
                {AGES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <label>{t.gender}
              <select name="gender" required defaultValue="">
                <option value="" disabled>{t.choose}</option>
                {GENDERS.map((g) => <option key={g} value={g}>{t.genders[g]}</option>)}
              </select>
            </label>
            <label>{t.district}<input name="district" required maxLength={80} /></label>
            <label>{t.firstLanguage}
              <select name="firstLanguage" defaultValue="Telugu">
                <option value="Telugu">{t.telugu}</option><option value="Other">{t.other}</option>
              </select>
            </label>
          </div>
          <label className="check"><input type="checkbox" name="consent" value="yes" required /><span>{consent.required}</span></label>
          <label className="check"><input type="checkbox" name="publicDataset" value="yes" /><span>{consent.public} <em>{t.optional}</em></span></label>
          <p className="fine">
            {t.keepNote}{" "}
            {t.policies[0]}<a href="/privacy" target="_blank">{t.policies[1]}</a>{t.policies[2]}<a href="/terms" target="_blank">{t.policies[3]}</a>{t.policies[4]}
          </p>
          <div className="rec-actions">
            <button type="button" onClick={() => dialog.current?.close()}>{t.cancel}</button>
            <button className="primary">{t.agree}</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
