import { clsx } from "../lib/format";

export function Dot({ tone }: { tone: "muted" | "ok" | "warn" | "info" }) {
  const bg =
    tone === "ok"
      ? "bg-emerald-600"
      : tone === "warn"
        ? "bg-amber-500"
        : tone === "info"
          ? "bg-sky-600"
          : "bg-black/35";
  return <span className={clsx("inline-block h-2.5 w-2.5 rounded-full", bg)} />;
}
