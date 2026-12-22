import { Bento } from "@/components/ui/Bento";

export function StatCard({ label, value, hint, solid = false }: { label: string; value: string | number; hint?: string; solid?: boolean }) {
  return (
    <Bento solid={solid} interactive={!solid}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${solid ? "text-paper/75" : "text-mute"}`}>{label}</p>
      <p className={`mt-4 font-display text-4xl ${solid ? "" : "text-editorial"}`}>{value}</p>
      {hint && <p className={`mt-2 text-xs ${solid ? "text-paper/75" : "text-mute"}`}>{hint}</p>}
    </Bento>
  );
}
