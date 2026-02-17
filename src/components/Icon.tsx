export function Icon({ label, emoji }: { label: string; emoji: string }) {
  return (
    <span
      aria-label={label}
      title={label}
      className="inline-grid place-items-center"
      style={{ width: 18, height: 18, fontSize: 16, lineHeight: 1 }}
    >
      {emoji}
    </span>
  );
}
