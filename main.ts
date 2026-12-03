// Seven-Day Desk-Break Plan — make.fun program/v1 entry.
//
// Writes one short seven-day desk-break plan for office workers to
// /output/entry.txt: one routine a day, five minutes or less, no
// equipment, with stretches, eye rest, posture work and a breathing
// reset. Deterministic by construction: fixed text, no network, no
// clock, no randomness, no timestamps or paths in the output.

import { mkdirSync, writeFileSync } from "node:fs";

interface Day {
  n: number;
  theme: string;
  time: string;
  minutes: number;
  steps: string[];
}

const HEADER =
  "Seven-Day Desk-Break Plan: 5 minutes a day, no equipment, at your desk. Gentle only; stop if it hurts.";

const DAYS: Day[] = [
  {
    n: 1,
    theme: "Neck",
    time: "10:30",
    minutes: 4,
    steps: [
      "chin tucks x10.",
      "ear-to-shoulder 15s each side.",
      "shoulder rolls x10.",
      "4 breaths, in 4, out 6.",
    ],
  },
  {
    n: 2,
    theme: "Eyes",
    time: "11:00",
    minutes: 4,
    steps: [
      "look 20 ft away 20s.",
      "slow blinks x10.",
      "palm eyes 30s.",
      "neck rolls 30s each way.",
      "4 breaths.",
    ],
  },
  {
    n: 3,
    theme: "Shoulders",
    time: "14:00",
    minutes: 5,
    steps: [
      "blade squeezes x10, hold 5s.",
      "arm circles x10 each way.",
      "clasp hands, lift 20s.",
      "4 breaths.",
    ],
  },
  {
    n: 4,
    theme: "Back",
    time: "10:30",
    minutes: 4,
    steps: [
      "seated twist 20s each side.",
      "chair cat-cow x8.",
      "stand, reach overhead 20s.",
      "4 breaths.",
    ],
  },
  {
    n: 5,
    theme: "Posture",
    time: "15:00",
    minutes: 4,
    steps: [
      "sit tall, chin tucks x10.",
      "shoulder rolls x10.",
      "look 20 ft away 20s.",
      "4 breaths.",
    ],
  },
  {
    n: 6,
    theme: "Hands",
    time: "11:00",
    minutes: 4,
    steps: [
      "wrist circles x10 each way.",
      "finger spreads x10.",
      "prayer stretch 20s.",
      "eye rest 20s.",
      "4 breaths.",
    ],
  },
  {
    n: 7,
    theme: "Reset",
    time: "16:00",
    minutes: 5,
    steps: [
      "repeat a favourite move, 60s.",
      "full-body stretch 30s.",
      "eyes closed 30s.",
      "4 breaths.",
    ],
  },
];

function renderDay(d: Day): string {
  const steps = d.steps.map((s, i) => `${i + 1}) ${s}`).join(" ");
  return `Day ${d.n} ${d.theme} (${d.time}, ${d.minutes} min): ${steps}`;
}

const text = [HEADER, ...DAYS.map(renderDay)].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
