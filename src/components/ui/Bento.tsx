import { ReactNode } from "react";

type BentoProps = {
  children: ReactNode;
  className?: string;
  span?: string; // Tailwind col/row span classes, e.g. "md:col-span-2 md:row-span-2"
  solid?: boolean;
  interactive?: boolean;
};

export function Bento({ children, className = "", span = "", solid = false, interactive = false }: BentoProps) {
  const base = solid ? "bento-solid" : "bento";
  const hover = interactive && !solid ? "bento-hover" : "";
  return <div className={`${base} ${hover} ${span} ${className}`}>{children}</div>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Bento className="text-center py-12">
      <p className="font-display text-2xl text-ink">{title}</p>
      <p className="mt-2 text-sm text-mute">{body}</p>
    </Bento>
  );
}
