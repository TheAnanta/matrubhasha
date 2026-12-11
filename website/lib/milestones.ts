// Hours of recorded speech needed (in total) before each Nannaya version is trained.
// Change the numbers here. When a version is ready, set released: true,
// and add tryUrl to switch on the "Try now" button.
export type Milestone = { version: string; hours: number; released?: boolean; tryUrl?: string };

export const MILESTONES: Milestone[] = [
  { version: "1.0.0", hours: 50 },
  { version: "2.0.0", hours: 200 },
  { version: "3.0.0", hours: 1000 },
];

export type Stage = "released" | "training" | "collecting" | "upcoming";

// Where each version stands, given the hours collected so far.
export function stages(hours: number) {
  let collecting = false; // only the first unreached version is "collecting"
  return MILESTONES.map((m) => {
    let stage: Stage = "upcoming";
    if (m.released) stage = "released";
    else if (hours >= m.hours) stage = "training";
    else if (!collecting) { stage = "collecting"; collecting = true; }
    return { ...m, stage };
  });
}
