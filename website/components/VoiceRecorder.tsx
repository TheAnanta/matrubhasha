"use client";
import { useEffect, useRef, useState } from "react";
import { AGES, CONSENT_PUBLIC, CONSENT_REQUIRED, GENDERS, PROMPTS } from "../lib/consent";

const MIN_SECONDS = 10;
const MAX_SECONDS = 180;

type Phase = "idle" | "recording" | "review" | "uploading" | "done";

function pickMimeType() {
  const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];
  return types.find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t)) ?? "";
}

export default function VoiceRecorder() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [recordingId, setRecordingId] = useState("");

  const dialog = useRef<HTMLDialogElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stopAll = useRef<() => void>(() => {});
  const prompt = PROMPTS[promptIndex];

  useEffect(() => () => stopAll.current(), []);
  useEffect(() => () => { if (audio) URL.revokeObjectURL(audio.url); }, [audio]);

  useEffect(() => {
    if (phase === "recording" && seconds >= MAX_SECONDS) recorder.current?.stop();
  }, [phase, seconds]);

  function nextPrompt() {
    setPromptIndex((promptIndex + 1) % PROMPTS.length);
  }

  async function start(form: HTMLFormElement) {
    setDetails(Object.fromEntries(new FormData(form)) as Record<string, string>);
    dialog.current?.close();
    setMessage("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setMessage("This browser cannot record audio. Please try a recent Chrome, Safari or Firefox.");
      return;
    }
    let stream: MediaStream;
    try {
      // Turn off the browser's clean-up so we capture speech as it really sounds.
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch {
      setMessage("We could not use your microphone. Please allow microphone access and try again.");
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
      setMessage(`Please keep talking for at least ${MIN_SECONDS} seconds.`);
      return;
    }
    setMessage("");
    recorder.current?.stop();
  }

  function discard() {
    setAudio(null);
    setSeconds(0);
    setPhase("idle");
  }

  async function submit() {
    if (!audio) return;
    setPhase("uploading");
    setMessage("Uploading…");
    const body = new FormData();
    body.append("audio", audio.blob);
    body.append("promptId", prompt.id);
    body.append("seconds", String(seconds));
    Object.entries(details).forEach(([k, v]) => body.append(k, v));
    try {
      const res = await fetch("/api/recordings", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setRecordingId(data.id);
      setMessage("");
      setPhase("done");
    } catch (e) {
      setMessage(e instanceof Error && e.message ? e.message : "Upload failed. Check your connection and try again.");
      setPhase("review");
    }
  }

  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  if (phase === "done") {
    return (
      <div className="recorder done-state">
        <p className="big-thanks">ధన్యవాదాలు! Thank you.</p>
        <p>Your voice is now part of the data that will teach machines to understand Telugu.</p>
        <p className="rec-id">Recording ID: <code>{recordingId}</code></p>
        <p className="fine">Keep this ID. Send it to us if you ever want the recording deleted.</p>
        <button className="primary" onClick={() => { discard(); nextPrompt(); }}>Record another topic</button>
      </div>
    );
  }

  return (
    <div className="recorder">
      <p className="rec-label">Talk about this, in your own words</p>
      <div className="prompt" aria-live="polite">
        <p className="te" lang="te">{prompt.te}</p>
        <p className="prompt-en">{prompt.en}</p>
      </div>
      {phase === "idle" && <button className="link" onClick={nextPrompt}>Give me another topic</button>}

      <div className={`rec-stage is-${phase}`}>
        {phase === "recording" && (
          <div className="meter" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} style={{ transform: `scaleY(${Math.max(0.08, Math.min(1, level * 2.2 * (0.55 + ((i * 7) % 10) / 20)))})` }} />
            ))}
          </div>
        )}
        {phase === "recording" && <p className="timer"><span className="rec-dot" /> {time} <small>/ 3:00</small></p>}
        {phase === "idle" && <button className="primary mic" onClick={() => dialog.current?.showModal()}>● Start recording</button>}
        {phase === "recording" && <button className="primary mic" onClick={stop}>■ Stop</button>}
        {(phase === "review" || phase === "uploading") && audio && (
          <>
            <audio controls src={audio.url} />
            <div className="rec-actions">
              <button onClick={discard} disabled={phase === "uploading"}>Record again</button>
              <button className="primary" onClick={submit} disabled={phase === "uploading"}>Send recording</button>
            </div>
          </>
        )}
      </div>
      <p role="status" className="rec-message">{message}</p>
      <p className="fine">Speak naturally, as you would to a friend. Please do not say your name, phone number or other private details.</p>

      <dialog ref={dialog} className="consent" aria-labelledby="consent-title">
        <form method="dialog" onSubmit={(e) => { e.preventDefault(); start(e.currentTarget); }}>
          <h3 id="consent-title">Before you record</h3>
          <p>
            Your recording helps build speech technology for Indian languages. Please read this and tell us a little
            about yourself. This helps us check the models work for everyone.
          </p>
          <div className="consent-grid">
            <label>Age
              <select name="age" required defaultValue="">
                <option value="" disabled>Choose</option>
                {AGES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </label>
            <label>Gender
              <select name="gender" required defaultValue="">
                <option value="" disabled>Choose</option>
                {GENDERS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <label>District or town<input name="district" required maxLength={80} /></label>
            <label>First language
              <select name="firstLanguage" defaultValue="Telugu">
                <option>Telugu</option><option>Other</option>
              </select>
            </label>
          </div>
          <label className="check"><input type="checkbox" name="consent" value="yes" required /><span>{CONSENT_REQUIRED}</span></label>
          <label className="check"><input type="checkbox" name="publicDataset" value="yes" /><span>{CONSENT_PUBLIC} <em>(optional)</em></span></label>
          <p className="fine">
            We do not ask for your name. We keep your recording until you ask us to delete it, using the recording ID
            we show you afterwards.
          </p>
          <div className="rec-actions">
            <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
            <button className="primary">I agree, start recording</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
