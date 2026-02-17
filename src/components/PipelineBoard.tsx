import { STAGES } from "../lib/data";
import { formatDateShort } from "../lib/format";
import type { Project, StageKey } from "../lib/types";

export function PipelineBoard({
  items,
  onOpenProject,
  onMove,
  onAddProject,
}: {
  items: Project[];
  onOpenProject: (p: Project) => void;
  onMove: (id: string, stage: StageKey) => void;
  onAddProject?: () => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {STAGES.map((col) => {
        const colItems = items.filter((p) => p.stage === col.key);
        return (
          <div key={col.key} className="rounded-3xl border border-black/5 bg-white/25 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold text-black/70">{col.label}</div>
              <div className="flex items-center gap-2">
                <div className="text-xs text-black/40">{colItems.length}</div>
                {onAddProject && (
                  <button
                    onClick={onAddProject}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white/60 text-black/60 hover:bg-white hover:text-black"
                    title="Add new project"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {colItems.map((p) => (
                <div key={p.id} className="rounded-3xl border border-black/5 bg-white/40 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="mt-1 text-xs text-black/50">
                        {formatDateShort(p.start)} → {formatDateShort(p.end)}
                      </div>
                    </div>
                    <button
                      className="rounded-2xl border border-black/10 bg-white/50 px-3 py-1 text-xs hover:bg-white"
                      onClick={() => onOpenProject(p)}
                    >
                      Open
                    </button>
                  </div>

                  <div className="mt-3">
                    <div className="h-2 w-full rounded-full bg-black/5">
                      <div
                        className="h-2 rounded-full bg-black/70"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {STAGES.map((s) => (
                      <button
                        key={s.key}
                        className="rounded-2xl border border-black/10 bg-white/40 px-3 py-1 text-xs hover:bg-white disabled:opacity-50"
                        onClick={() => onMove(p.id, s.key)}
                        disabled={p.stage === s.key}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {colItems.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-black/10 bg-white/20 p-6 text-center text-sm text-black/45">
                  Drop a project here (demo)
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
