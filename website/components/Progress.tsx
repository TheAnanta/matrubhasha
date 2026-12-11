"use client";
import { useEffect, useState } from "react";
import type { Dict } from "../lib/i18n";
import { stages } from "../lib/milestones";

type Totals = { recordings: number; seconds: number };

// Fills {name} placeholders in a translated sentence.
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

// Live collection progress towards each model version.
export default function Progress({ t }: { t: Dict["progress"] }) {
  const [data, setData] = useState<Totals | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/stats", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((d) => { if (alive && d) setData(d); })
        .catch(() => {});
    load();
    const timer = setInterval(() => { if (document.visibilityState === "visible") load(); }, 60_000);
    window.addEventListener("mb:recorded", load); // sent by the recorder after an upload
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener("mb:recorded", load);
    };
  }, []);

  const seconds = data?.seconds ?? 0;
  const list = stages(seconds / 3600);
  const next = list.find((m) => m.stage === "collecting");
  const training = list.filter((m) => m.stage === "training");

  const length = (s: number) =>
    s < 3600 ? `${s > 0 && s < 60 ? "<1" : Math.floor(s / 60)} ${t.min}` : `${(Math.floor(s / 360) / 10).toLocaleString("en-IN")} ${t.hr}`;
  const secondsLeft = next ? next.hours * 3600 - seconds : 0;

  return (
    <div className="tracker">
      <dl className="counts">
        <div><dt>{t.recordings}</dt><dd>{data ? data.recordings.toLocaleString("en-IN") : "—"}</dd></div>
        <div><dt>{t.collected}</dt><dd>{data ? length(seconds) : "—"}</dd></div>
      </dl>

      {data && training.map((m) => (
        <p key={m.version} className="training" role="status">
          <span className="spinner" aria-hidden="true" />
          {fill(t.trainingBanner, { version: m.version })}
        </p>
      ))}

      {data && next && (
        <div className="goal">
          <p>
            {fill(t.toGo, {
              left: (Math.ceil(secondsLeft / 360) / 10).toLocaleString("en-IN"),
              version: next.version,
              count: Math.ceil(secondsLeft / 60).toLocaleString("en-IN"),
            })}
          </p>
          <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={next.hours} aria-valuenow={Math.floor(seconds / 3600)} aria-label={`v${next.version}`}>
            <span style={{ width: `${Math.min(100, (seconds / (next.hours * 3600)) * 100)}%` }} />
          </div>
        </div>
      )}

      <ol className="versions">
        {list.map((m) => (
          <li key={m.version} className={data ? m.stage : "upcoming"}>
            <strong>v{m.version}</strong>
            <span>{fill(t.target, { hours: m.hours.toLocaleString("en-IN") })}</span>
            <em>{data ? t.stages[m.stage] : "—"}</em>
          </li>
        ))}
      </ol>
      <p className="small">{t.note}</p>
    </div>
  );
}
