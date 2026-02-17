import { clsx } from "../lib/format";
import { Dot } from "./Dot";

export function PermissionsMatrix() {
  const roles = ["Viewer", "Editor", "Admin"];
  const rows = [
    { item: "View timeline", v: true, e: true, a: true },
    { item: "Move pipeline cards", v: false, e: true, a: true },
    { item: "Edit dates & milestones", v: false, e: true, a: true },
    { item: "Invite members", v: false, e: false, a: true },
    { item: "Manage permissions", v: false, e: false, a: true },
  ];
  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/30">
      <div className="grid grid-cols-4 border-b border-black/5 bg-white/35 p-4 text-sm font-semibold">
        <div className="text-black/70">Permission</div>
        {roles.map((r) => (
          <div key={r} className="text-center text-black/70">
            {r}
          </div>
        ))}
      </div>
      {rows.map((r, idx) => (
        <div
          key={r.item}
          className={clsx(
            "grid grid-cols-4 p-4 text-sm",
            idx !== rows.length - 1 && "border-b border-black/5"
          )}
        >
          <div className="text-black/70">{r.item}</div>
          {[r.v, r.e, r.a].map((ok, i) => (
            <div key={i} className="grid place-items-center">
              {ok ? <Dot tone="ok" /> : <Dot tone="muted" />}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
