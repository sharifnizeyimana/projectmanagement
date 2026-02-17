export function ProgressBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-2">
      <div className="h-2 w-full rounded-full bg-black/5">
        <div className="h-2 rounded-full bg-black/70" style={{ width: `${v}%` }} />
      </div>
      <div className="text-xs text-black/45">Progress: {v}%</div>
    </div>
  );
}
