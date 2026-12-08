"use client";
import { useEffect, useState } from "react";
import type { Dict } from "../lib/i18n";

type Tab = "speak" | "write" | "updates";

export default function JoinTabs({ t, speak, write, updates }: {
  t: Dict["tabs"]; speak: React.ReactNode; write: React.ReactNode; updates: React.ReactNode;
}) {
  const [tab, setTab] = useState<Tab>("speak");

  // The hero's "Get updates" button links to #updates: open that tab.
  useEffect(() => {
    const sync = () => { if (window.location.hash === "#updates") setTab("updates"); };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const tabs: [Tab, string, React.ReactNode][] = [["speak", t.speak, speak], ["write", t.write, write], ["updates", t.updates, updates]];
  return (
    <>
      <div className="join-tabs" role="tablist" aria-label={t.label}>
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tabs.map(([id, , panel]) => <div key={id} role="tabpanel" hidden={tab !== id}>{panel}</div>)}
    </>
  );
}
