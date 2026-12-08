"use client";
import { useState } from "react";

export default function JoinTabs({ speak, write }: { speak: React.ReactNode; write: React.ReactNode }) {
  const [tab, setTab] = useState<"speak" | "write">("speak");
  return (
    <>
      <div className="join-tabs" role="tablist" aria-label="How you want to help">
        <button role="tab" aria-selected={tab === "speak"} onClick={() => setTab("speak")}>Lend your voice</button>
        <button role="tab" aria-selected={tab === "write"} onClick={() => setTab("write")}>Write to us</button>
      </div>
      <div role="tabpanel" hidden={tab !== "speak"}>{speak}</div>
      <div role="tabpanel" hidden={tab !== "write"}>{write}</div>
    </>
  );
}
