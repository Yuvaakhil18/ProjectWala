export function Logo({ light = false }: { light?: boolean }) {
  const text = light ? "text-paper" : "text-ink";
  return (
    <span className={`flex items-center gap-2 ${text}`}>
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-editorial font-display text-sm text-paper">P</span>
      <span className="font-display text-lg tracking-tight">Project<span className="text-editorial">Wala</span></span>
    </span>
  );
}
