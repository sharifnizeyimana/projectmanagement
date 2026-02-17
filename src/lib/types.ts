export type StageKey = "backlog" | "in_progress" | "review" | "done";
export type MilestoneStatus = "todo" | "in_progress" | "done";

export type Milestone = {
  id: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  status: MilestoneStatus;
};

export type Project = {
  id: string;
  name: string;
  owner: string;
  stage: StageKey;
  start: string;
  end: string;
  progress: number;
  nextMilestone: string;
  tags: string[];
  members: string[];
  timeline: Milestone[];
  user_id?: string;
};

export type StageDef = { key: StageKey; label: string };
