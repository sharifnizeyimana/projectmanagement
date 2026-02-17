import type { Project, StageDef } from "./types";

export const STAGES: StageDef[] = [
  { key: "backlog", label: "Backlog" },
  { key: "in_progress", label: "In Progress" },
  { key: "review", label: "Review" },
  { key: "done", label: "Done" },
];

export const initialProjects: Project[] = [
  {
    id: "p1",
    name: "Rig Journey Manager",
    owner: "Sharif",
    stage: "in_progress",
    start: "2026-01-05",
    end: "2026-02-20",
    progress: 62,
    nextMilestone: "2026-01-18",
    tags: ["Operations", "Safety"],
    members: ["S", "A", "T"],
    timeline: [
      { id: "m1", title: "Requirements locked", date: "2026-01-10", status: "done" },
      { id: "m2", title: "Pipeline board live", date: "2026-01-18", status: "in_progress" },
      { id: "m3", title: "Sharing + permissions", date: "2026-01-26", status: "todo" },
    ],
  },
  {
    id: "p2",
    name: "Maintenance + Inventory Link",
    owner: "Tech Team",
    stage: "review",
    start: "2026-01-02",
    end: "2026-01-25",
    progress: 84,
    nextMilestone: "2026-01-14",
    tags: ["Engineering"],
    members: ["T", "M"],
    timeline: [
      { id: "m1", title: "DB mapping", date: "2026-01-06", status: "done" },
      { id: "m2", title: "Checklist sync", date: "2026-01-14", status: "in_progress" },
      { id: "m3", title: "QA + release", date: "2026-01-22", status: "todo" },
    ],
  },
  {
    id: "p3",
    name: "Safety Induction VR Module",
    owner: "Creative",
    stage: "backlog",
    start: "2026-02-01",
    end: "2026-03-10",
    progress: 12,
    nextMilestone: "2026-02-04",
    tags: ["VR", "Training"],
    members: ["C", "V"],
    timeline: [
      { id: "m1", title: "Storyboard draft", date: "2026-02-04", status: "todo" },
      { id: "m2", title: "Prototype build", date: "2026-02-20", status: "todo" },
      { id: "m3", title: "Pilot session", date: "2026-03-05", status: "todo" },
    ],
  },
  {
    id: "p4",
    name: "SA/J Perfume Booth Launch",
    owner: "Sharif",
    stage: "done",
    start: "2025-12-20",
    end: "2026-01-08",
    progress: 100,
    nextMilestone: "2026-01-08",
    tags: ["Brand", "Retail"],
    members: ["S", "B"],
    timeline: [
      { id: "m1", title: "Booth design approved", date: "2025-12-26", status: "done" },
      { id: "m2", title: "Print + packaging", date: "2026-01-03", status: "done" },
      { id: "m3", title: "Soft launch", date: "2026-01-08", status: "done" },
    ],
  },
];
