import { STAGES } from "../lib/data";
import { clsx } from "../lib/format";
import type { StageKey } from "../lib/types";
import { Dot } from "./Dot";

export function StagePill({ stage }: { stage: StageKey }) {
  const label = STAGES.find((s) => s.key === stage)?.label ?? stage;
  const tone =
    stage === "done"
      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700"
      : stage === "review"
        ? "bg-amber-500/10 border-amber-500/20 text-amber-700"
        : stage === "in_progress"
          ? "bg-sky-500/10 border-sky-500/20 text-sky-700"
          : "bg-neutral-900/5 border-neutral-900/10 text-neutral-700";

  const dotTone =
    stage === "done"
      ? "ok"
      : stage === "review"
        ? "warn"
        : stage === "in_progress"
          ? "info"
          : "muted";

  return (
    <span
      className={clsx("inline-flex items-center gap-2 rounded-full border px-2 py-1 text-xs", tone)}
    >
      <Dot tone={dotTone} />
      {label}
    </span>
  );
}
