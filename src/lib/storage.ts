import { initialProjects, STAGES } from "./data";
import type { Milestone, Project, StageKey } from "./types";

const STORAGE_KEY = "pm_mvp_projects_v2";
const STORAGE_VERSION = 1;

const stageKeys = new Set<StageKey>(STAGES.map((s) => s.key));
const milestoneStatuses = new Set(["todo", "in_progress", "done"] as const);

const isString = (v: unknown): v is string => typeof v === "string";
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every(isString);

const isMilestone = (v: unknown): v is Milestone => {
  if (!v || typeof v !== "object") return false;
  const m = v as Milestone;
  return isString(m.id) && isString(m.title) && isString(m.date) && milestoneStatuses.has(m.status);
};

const isProject = (v: unknown): v is Project => {
  if (!v || typeof v !== "object") return false;
  const p = v as Project;
  return (
    isString(p.id) &&
    isString(p.name) &&
    isString(p.owner) &&
    isString(p.start) &&
    isString(p.end) &&
    isString(p.nextMilestone) &&
    stageKeys.has(p.stage) &&
    isNumber(p.progress) &&
    isStringArray(p.tags) &&
    isStringArray(p.members) &&
    Array.isArray(p.timeline) &&
    p.timeline.length > 0 &&
    p.timeline.every(isMilestone)
  );
};

const parseProjects = (value: unknown) => {
  if (Array.isArray(value)) return value.filter(isProject);
  if (value && typeof value === "object") {
    const obj = value as { version?: number; projects?: unknown };
    if (obj.version === STORAGE_VERSION && Array.isArray(obj.projects)) {
      return obj.projects.filter(isProject);
    }
  }
  return [] as Project[];
};

export const loadProjects = (): Project[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialProjects;
    const parsed = JSON.parse(raw);
    const safe = parseProjects(parsed);
    return safe.length ? safe : initialProjects;
  } catch {
    return initialProjects;
  }
};

export const saveProjects = (projects: Project[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: STORAGE_VERSION, projects }));
  } catch {
    // Ignore storage errors in demo mode.
  }
};
