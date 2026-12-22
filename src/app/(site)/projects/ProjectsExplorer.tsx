"use client";

import { useMemo, useState } from "react";
import { projects, domains } from "@/lib/data";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Bento, EmptyState } from "@/components/ui/Bento";

export function ProjectsExplorer() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<string>("All");
  const [tech, setTech] = useState<string>("All");

  const techs = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.stack))), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesQ = !q || [p.title, p.summary, p.domain, ...p.stack].join(" ").toLowerCase().includes(q);
      const matchesD = domain === "All" || p.domain === domain;
      const matchesT = tech === "All" || p.stack.includes(tech);
      return matchesQ && matchesD && matchesT;
    });
  }, [query, domain, tech]);

  return (
    <div className="space-y-6">
      <Bento className="grid gap-5 md:grid-cols-3 !p-6">
        <div className="md:col-span-3">
          <label htmlFor="search" className="label">Search projects</label>
          <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “marketplace” or “PostgreSQL”" className="input" />
        </div>
        <div>
          <span className="label">Domain</span>
          <div className="flex flex-wrap gap-2">
            {["All", ...domains].map((d) => (
              <button key={d} onClick={() => setDomain(d)} aria-pressed={domain === d} className={`chip transition ${domain === d ? "!bg-editorial !text-paper !border-editorial" : "hover:border-editorial"}`}>{d}</button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <span className="label">Technology</span>
          <div className="flex flex-wrap gap-2">
            {["All", ...techs].map((t) => (
              <button key={t} onClick={() => setTech(t)} aria-pressed={tech === t} className={`chip transition ${tech === t ? "!bg-editorial !text-paper !border-editorial" : "hover:border-editorial"}`}>{t}</button>
            ))}
          </div>
        </div>
      </Bento>

      <p className="text-sm text-mute" aria-live="polite">{results.length} project{results.length === 1 ? "" : "s"}</p>

      {results.length === 0 ? (
        <EmptyState title="No matching projects" body="Try a different keyword or clear the filters." />
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {results.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      )}
    </div>
  );
}
