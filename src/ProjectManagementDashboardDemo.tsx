import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AvatarStack,
  ChartsPanel,
  Dot,
  Icon,
  Modal,
  PermissionsMatrix,
  PipelineBoard,
  ProgressBar,
  StagePill,
  TimelineList,
} from "./components";
import { STAGES, initialProjects } from "./lib/data";
import { clsx, formatDateShort } from "./lib/format";
import { useAuth } from "./lib/auth";
import { createProject, getProjects, updateProject } from "./lib/api";
import {
  exportMilestonesCsv,
  exportPdfReport,
  exportProjectsCsv,
  exportProjectsExcel,
} from "./lib/export";
import type { Project, StageKey } from "./lib/types";

const makeId = () =>
  typeof globalThis.crypto?.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : `p${Math.random().toString(16).slice(2, 8)}`;

const getIsoDate = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export default function ProjectManagementDashboardDemo() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState<"workflows" | "pipeline" | "timeline" | "permissions">(
    "workflows"
  );
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("New Project");

  useEffect(() => {
    if (newOpen) setNewProjectName("New Project");
  }, [newOpen]);

  const refreshProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getProjects();
      setProjects(data);
      setLoadError("");
    } catch (error) {
      console.error(error);
      setLoadError("Could not load projects. Ensure the API is running.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProjects();
  }, [user, refreshProjects]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) =>
      [p.name, p.owner, p.stage, ...(p.tags || [])].some((x) => String(x).toLowerCase().includes(q))
    );
  }, [projects, query]);

  const totals = useMemo(() => {
    const total = projects.length;
    const done = projects.filter((p) => p.stage === "done").length;
    const inProgress = projects.filter((p) => p.stage === "in_progress").length;
    const review = projects.filter((p) => p.stage === "review").length;
    return { total, done, inProgress, review };
  }, [projects]);

  const executions = useMemo(() => {
    const base = projects.reduce((acc, p) => acc + Math.round(p.progress / 3), 0);
    return 280 + base;
  }, [projects]);

  const stageData = useMemo(
    () =>
      STAGES.map((stage) => ({
        name: stage.label,
        value: projects.filter((p) => p.stage === stage.key).length,
        color:
          stage.key === "done"
            ? "#10b981"
            : stage.key === "review"
              ? "#f59e0b"
              : stage.key === "in_progress"
                ? "#38bdf8"
                : "#94a3b8",
      })),
    [projects]
  );

  const progressData = useMemo(
    () =>
      projects
        .slice()
        .sort((a, b) => b.progress - a.progress)
        .slice(0, 6)
        .map((project) => ({ name: project.name, progress: project.progress })),
    [projects]
  );

  const timelineData = useMemo(
    () =>
      projects.slice(0, 6).map((project) => {
        const start = new Date(project.start);
        const end = new Date(project.end);
        const duration = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000));
        return { name: project.name, duration };
      }),
    [projects]
  );

  const showPdfExport = import.meta.env.VITE_BACKEND === "supabase";

  const openProject = (p: Project) => setSelected(p);
  const moveProject = (projectId: string, stage: StageKey) => {
    setProjects((prev) => {
      const updated = prev.find((p) => p.id === projectId);
      const oldStage = updated?.stage;
      if (updated) {
        updateProject({ ...updated, stage }).catch(() => {
          setLoadError("Could not update project stage. Try again.");
          // Rollback on failure
          if (oldStage) {
            setProjects((current) =>
              current.map((p) => (p.id === projectId ? { ...p, stage: oldStage } : p))
            );
          }
        });
      }
      return prev.map((p) => (p.id === projectId ? { ...p, stage } : p));
    });
  };

  const ownerInitial = (user?.name?.[0] ?? "S").toUpperCase();
  const ownerName = user?.name ?? "Sharif";
  const ownerEmail = user?.email ?? "customerpop@gmail.com";

  const handleCreateProject = () => {
    const name = newProjectName.trim() || "New Project";
    const id = makeId();
    const draft: Project = {
      id,
      name,
      owner: ownerName,
      stage: "backlog",
      start: getIsoDate(0),
      end: getIsoDate(28),
      progress: 0,
      nextMilestone: getIsoDate(7),
      tags: ["New"],
      members: [ownerInitial],
      timeline: [{ id: "m1", title: "Kickoff", date: getIsoDate(7), status: "todo" }],
    };
    setProjects((prev) => [draft, ...prev]);
    createProject(draft).catch(() => {
      setLoadError("Could not create the project. Try again.");
    });
    setNewOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-200 text-neutral-900 page-shell page-enter">
      <div className="mx-auto max-w-6xl p-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/35 shadow-xl backdrop-blur-xl">
          <div className="flex">
            {/* Left Rail */}
            <aside className="w-16 border-r border-black/5 bg-white/30 p-3">
              <div className="flex h-full flex-col items-center justify-between">
                <div className="space-y-3">
                  <div className="rounded-2xl bg-black/85 p-3 text-white">
                    <Icon label="Home" emoji="⌂" />
                  </div>
                  <button className="rounded-2xl p-3 hover:bg-black/5" title="Projects">
                    <Icon label="Projects" emoji="📁" />
                  </button>
                  <button className="rounded-2xl p-3 hover:bg-black/5" title="Team">
                    <Icon label="Team" emoji="👥" />
                  </button>
                  <button className="rounded-2xl p-3 hover:bg-black/5" title="Shared">
                    <Icon label="Shared" emoji="🔗" />
                  </button>
                </div>
                <button className="rounded-2xl p-3 hover:bg-black/5" title="Settings">
                  <Icon label="Settings" emoji="⚙️" />
                </button>
              </div>
            </aside>

            {/* Workspace Sidebar */}
            <aside className="w-80 border-r border-black/5 bg-white/25 p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-black/15 text-sm font-semibold text-black/60">
                  {ownerInitial}
                </div>
                <div className="leading-tight">
                  <div className="font-semibold">{ownerName}</div>
                  <div className="text-sm text-black/50">{ownerEmail}</div>
                </div>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <section>
                  <div className="mb-2 text-xs font-semibold tracking-wide text-black/50">
                    Projects
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between rounded-xl bg-white/40 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <Dot tone="muted" />
                        <span className="font-medium">Dashboard</span>
                      </div>
                      <span className="text-black/40">{totals.total}</span>
                    </div>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 hover:bg-white/30">
                      <Icon label="Library" emoji="🗂️" /> Library
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 hover:bg-white/30">
                      <Icon label="Shared" emoji="🔗" /> Shared Projects
                    </button>
                  </div>
                </section>

                <section>
                  <div className="mb-2 text-xs font-semibold tracking-wide text-black/50">
                    History
                  </div>
                  <div className="space-y-1">
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 hover:bg-white/30">
                      <Icon label="Clock" emoji="🕒" /> Recently Edited
                    </button>
                    <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 hover:bg-white/30">
                      <Icon label="Archive" emoji="🗄️" /> Archive
                    </button>
                  </div>
                </section>
              </div>
            </aside>

            {/* Main */}
            <main className="flex-1 p-6">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-semibold">Dashboard</h1>
                  <p className="mt-1 text-sm text-black/45">
                    Share timelines, track pipeline, and manage permissions.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="hidden md:flex items-center gap-3 rounded-2xl border border-black/10 bg-white/40 px-4 py-2 text-sm">
                    <div className="text-black/60">Signed in</div>
                    <div className="font-semibold text-black/80">{ownerName}</div>
                  </div>
                  <button
                    onClick={() => setNewOpen(true)}
                    className="rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black"
                  >
                    New Project
                  </button>
                  <button
                    onClick={() => setShareOpen(true)}
                    className="rounded-2xl border border-black/10 bg-white/40 px-4 py-2 text-sm hover:bg-white/60"
                  >
                    Share Workspace
                  </button>
                  <button
                    onClick={logout}
                    className="rounded-2xl border border-black/10 bg-white/40 px-4 py-2 text-sm hover:bg-white/60"
                  >
                    Sign out
                  </button>
                </div>
              </div>

              {loadError ? (
                <div className="mt-4 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-700">
                  {loadError}
                  <button
                    className="ml-3 rounded-xl border border-red-200 bg-white px-3 py-1 text-xs text-red-700"
                    onClick={refreshProjects}
                  >
                    Retry
                  </button>
                </div>
              ) : null}

              {isLoading ? (
                <div className="mt-4 rounded-2xl border border-black/5 bg-white/40 px-4 py-3 text-sm text-black/60">
                  Loading projects...
                </div>
              ) : null}

              {/* KPI row */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="col-span-1 md:col-span-2 rounded-3xl border border-black/5 bg-white/30 p-5">
                  <div className="text-sm text-black/45">Executions</div>
                  <div className="mt-2 flex items-end justify-between">
                    <div className="text-6xl font-semibold tracking-tight">{executions}</div>
                    <div className="rounded-full border border-black/10 bg-white/40 px-3 py-1 text-sm">
                      ↑ 204%
                    </div>
                  </div>
                  <button className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white/40 px-4 py-2 text-sm hover:bg-white/60">
                    See Report <Icon label="Arrow" emoji="↗" />
                  </button>
                </div>

                <div className="rounded-3xl border border-black/5 bg-white/30 p-5">
                  <div className="text-sm text-black/45">Overview</div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-black/5 bg-white/35 p-3">
                      <div className="text-xs text-black/45">Projects</div>
                      <div className="mt-1 text-2xl font-semibold">{totals.total}</div>
                    </div>
                    <div className="rounded-2xl border border-black/5 bg-white/35 p-3">
                      <div className="text-xs text-black/45">In Progress</div>
                      <div className="mt-1 text-2xl font-semibold">{totals.inProgress}</div>
                    </div>
                    <div className="rounded-2xl border border-black/5 bg-white/35 p-3">
                      <div className="text-xs text-black/45">Review</div>
                      <div className="mt-1 text-2xl font-semibold">{totals.review}</div>
                    </div>
                    <div className="rounded-2xl border border-black/5 bg-white/35 p-3">
                      <div className="text-xs text-black/45">Done</div>
                      <div className="mt-1 text-2xl font-semibold">{totals.done}</div>
                    </div>
                  </div>
                </div>
              </div>

              <ChartsPanel
                stageData={stageData}
                progressData={progressData}
                timelineData={timelineData}
                onExportCsv={() => exportProjectsCsv(projects)}
                onExportMilestonesCsv={() => exportMilestonesCsv(projects)}
                onExportPdf={() => exportPdfReport(projects)}
                onExportExcel={() => exportProjectsExcel(projects)}
                showPdfExport={showPdfExport}
                isLoading={isLoading}
              />

              {/* Tabs + Search */}
              <div className="mt-7 rounded-3xl border border-black/5 bg-white/25 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-2xl font-semibold">Executions</div>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-black/50">
                      {(["workflows", "pipeline", "timeline", "permissions"] as const).map((k) => (
                        <button
                          key={k}
                          className={clsx(
                            "inline-flex items-center gap-2 pb-1 hover:text-black/70",
                            tab === k && "border-b border-black/40 text-black/75"
                          )}
                          onClick={() => setTab(k)}
                        >
                          {k === "workflows" ? (
                            <>
                              <Icon label="Workflows" emoji="📁" /> Workflows
                            </>
                          ) : k === "pipeline" ? (
                            <>
                              <Icon label="Pipeline" emoji="🧩" /> Pipeline
                            </>
                          ) : k === "timeline" ? (
                            <>
                              <Icon label="Timeline" emoji="🗓️" /> Timeline
                            </>
                          ) : (
                            <>
                              <Icon label="Permissions" emoji="🛡️" /> Permissions
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl border border-black/5 bg-white/35 px-3 py-2">
                    <Icon label="Search" emoji="🔎" />
                    <label className="sr-only" htmlFor="project-search">
                      Search projects
                    </label>
                    <input
                      id="project-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      className="w-64 bg-transparent text-sm outline-none placeholder:text-black/35"
                      placeholder="Search projects"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  {tab === "workflows" ? (
                    <div className="space-y-3">
                      {!isLoading && projects.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-black/10 bg-white/20 p-10 text-center text-sm text-black/45">
                          No projects yet. Load sample data to get started.
                          <div className="mt-3">
                            <button
                              className="rounded-2xl border border-black/10 bg-white/50 px-4 py-2 text-sm hover:bg-white"
                              onClick={async () => {
                                try {
                                  for (const project of initialProjects) {
                                    await createProject(project);
                                  }
                                  refreshProjects();
                                } catch {
                                  setLoadError(
                                    "Could not load sample data. Ensure the API is running."
                                  );
                                }
                              }}
                            >
                              Load sample data
                            </button>
                          </div>
                        </div>
                      ) : null}
                      {filtered.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-3xl border border-black/5 bg-white/35 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <div className="text-lg font-semibold">{p.name}</div>
                                <StagePill stage={p.stage} />
                                <div className="hidden md:flex items-center gap-2">
                                  {p.tags.map((t) => (
                                    <span
                                      key={t}
                                      className="rounded-full border border-black/10 bg-white/40 px-2 py-1 text-xs text-black/60"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="mt-1 text-sm text-black/50">
                                Owner: {p.owner} • {formatDateShort(p.start)} →{" "}
                                {formatDateShort(p.end)} • Next: {formatDateShort(p.nextMilestone)}
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <AvatarStack members={p.members} />
                              <button
                                className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white/40 px-3 py-2 text-sm hover:bg-white/60"
                                onClick={() => openProject(p)}
                              >
                                Open <Icon label="Chevron" emoji="›" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-3">
                            <ProgressBar value={p.progress} />
                          </div>
                        </div>
                      ))}
                      {filtered.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-black/10 bg-white/20 p-10 text-center text-sm text-black/45">
                          No projects match your search.
                        </div>
                      ) : null}
                    </div>
                  ) : tab === "pipeline" ? (
                    <PipelineBoard
                      items={filtered}
                      onOpenProject={openProject}
                      onMove={moveProject}
                      onAddProject={() => setNewOpen(true)}
                    />
                  ) : tab === "timeline" ? (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filtered.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-3xl border border-black/5 bg-white/35 p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-lg font-semibold">{p.name}</div>
                              <div className="mt-1 text-sm text-black/50">
                                {formatDateShort(p.start)} → {formatDateShort(p.end)}
                              </div>
                            </div>
                            <StagePill stage={p.stage} />
                          </div>
                          <div className="mt-4">
                            <TimelineList project={p} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <PermissionsMatrix />
                  )}
                </div>
              </div>

              <div className="mt-4 text-xs text-black/40">
                Demo only: search, pipeline actions, exports, and modals are enabled.
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Project modal */}
      <Modal
        open={!!selected}
        title={selected ? selected.name : ""}
        description="Timeline and project details"
        onClose={() => setSelected(null)}
        footer={
          <>
            <button
              className="rounded-2xl border border-black/10 bg-white/50 px-4 py-2 text-sm hover:bg-white"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
            <button
              className="rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black"
              onClick={() => setShareOpen(true)}
            >
              Share
            </button>
          </>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <StagePill stage={selected.stage} />
              {selected.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-black/10 bg-white/50 px-2 py-1 text-xs text-black/60"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
                <div className="text-xs text-black/45">Owner</div>
                <div className="mt-1 font-semibold">{selected.owner}</div>
              </div>
              <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
                <div className="text-xs text-black/45">Next milestone</div>
                <div className="mt-1 font-semibold">{formatDateShort(selected.nextMilestone)}</div>
              </div>
              <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
                <div className="text-xs text-black/45">Start</div>
                <div className="mt-1 font-semibold">{formatDateShort(selected.start)}</div>
              </div>
              <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
                <div className="text-xs text-black/45">End</div>
                <div className="mt-1 font-semibold">{formatDateShort(selected.end)}</div>
              </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
              <div className="text-xs text-black/45">Members</div>
              <div className="mt-2">
                <AvatarStack members={selected.members} />
              </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
              <div className="text-xs text-black/45">Progress</div>
              <div className="mt-1 text-lg font-semibold">{selected.progress}%</div>
              <div className="mt-3">
                <ProgressBar value={selected.progress} />
              </div>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
              <div className="text-xs text-black/45">Milestones</div>
              <div className="mt-3">
                <TimelineList project={selected} />
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Share modal */}
      <Modal
        open={shareOpen}
        title="Share Workspace"
        description="Invite teammates and create share links"
        onClose={() => setShareOpen(false)}
        footer={
          <>
            <button
              className="rounded-2xl border border-black/10 bg-white/50 px-4 py-2 text-sm hover:bg-white"
              onClick={() => setShareOpen(false)}
            >
              Cancel
            </button>
            <button
              className="rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black"
              onClick={() => setShareOpen(false)}
            >
              Copy share link
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
            <div className="text-sm font-semibold">Invite by email</div>
            <div className="mt-2 flex gap-2">
              <label className="sr-only" htmlFor="invite-email">
                Invite email
              </label>
              <input
                id="invite-email"
                className="flex-1 rounded-2xl border border-black/10 bg-white/60 px-3 py-2 text-sm outline-none"
                placeholder="name@company.com"
                type="email"
              />
              <button className="rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white">
                Invite
              </button>
            </div>
            <div className="mt-2 text-xs text-black/45">Roles: Viewer / Editor / Admin (demo)</div>
          </div>

          <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
            <div className="text-sm font-semibold">Share link</div>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 truncate rounded-2xl border border-black/10 bg-white/60 px-3 py-2 text-sm text-black/70">
                https://app.example.com/share/abc123
              </div>
              <button className="rounded-2xl border border-black/10 bg-white/60 px-4 py-2 text-sm hover:bg-white">
                Copy
              </button>
            </div>
            <div className="mt-2 text-xs text-black/45">
              You can later restrict it by expiration date.
            </div>
          </div>
        </div>
      </Modal>

      {/* New project modal */}
      <Modal
        open={newOpen}
        title="Create a project"
        description="Set the name and create a new workspace"
        onClose={() => setNewOpen(false)}
        footer={
          <>
            <button
              className="rounded-2xl border border-black/10 bg-white/50 px-4 py-2 text-sm hover:bg-white"
              onClick={() => setNewOpen(false)}
            >
              Cancel
            </button>
            <button
              className="rounded-2xl bg-black/85 px-4 py-2 text-sm text-white hover:bg-black"
              onClick={handleCreateProject}
            >
              Create
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/5 bg-white/40 p-4">
            <div className="text-sm font-semibold">Project name</div>
            <label className="sr-only" htmlFor="project-name">
              Project name
            </label>
            <input
              id="project-name"
              className="mt-2 w-full rounded-2xl border border-black/10 bg-white/60 px-3 py-2 text-sm outline-none"
              value={newProjectName}
              onChange={(event) => setNewProjectName(event.target.value)}
            />
            <div className="mt-2 text-xs text-black/45">
              In the real app, this saves to your database.
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
