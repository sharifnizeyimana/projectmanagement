import { formatDateShort } from "../lib/format";
import type { Project } from "../lib/types";
import { Dot } from "./Dot";

export function TimelineList({ project }: { project: Project }) {
  return (
    <div className="space-y-3">
      {project.timeline
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((m) => {
          const tone: "muted" | "ok" | "warn" | "info" =
            m.status === "done" ? "ok" : m.status === "in_progress" ? "info" : "muted";
          return (
            <div
              key={m.id}
              className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white/40 p-4"
            >
              <div className="mt-1">
                <Dot tone={tone} />
              </div>
              <div className="flex-1">
                <div className="font-semibold">{m.title}</div>
                <div className="mt-1 text-sm text-black/50">
                  {formatDateShort(m.date)} • {m.status.replace("_", " ")}
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
}
