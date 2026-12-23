export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="15" fill="#654661" />
      <path d="M13 34V14h12a6 6 0 0 1 0 12h-6" stroke="#FCFAF7" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m20 30 3 5 4-7 4 7 5-10" stroke="#E6BE88" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? "text-paper" : "text-ink"}`}>
      <BrandMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-xl font-semibold tracking-tight">Project<span className={light ? "text-[#E6BE88]" : "text-editorial"}>Wala</span></span>
    </span>
  );
}
