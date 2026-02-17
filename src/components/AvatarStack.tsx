export function AvatarStack({ members }: { members: string[] }) {
  return (
    <div className="flex -space-x-2">
      {members.slice(0, 5).map((m, i) => (
        <div
          key={`${m}-${i}`}
          className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-white/60 text-xs font-semibold text-black/70 backdrop-blur"
          title={m}
        >
          {m}
        </div>
      ))}
      {members.length > 5 ? (
        <div className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-white/60 text-xs text-black/60">
          +{members.length - 5}
        </div>
      ) : null}
    </div>
  );
}
