import Link from "next/link";
import { Project } from "@/lib/data";
import { Bento, Chip } from "@/components/ui/Bento";

export function ProjectCard({ project, span = "" }: { project: Project; span?: string }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-editorial rounded-bento">
      <Bento interactive span={span} className="flex h-full flex-col">
        <div className="flex items-center justify-between">
          <Chip>{project.domain}</Chip>
          <span className="text-xs text-mute">{project.status}</span>
        </div>
        <h3 className="mt-6 font-display text-2xl leading-tight text-ink group-hover:text-editorial">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mute">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {project.stack.map((s) => <span key={s} className="text-xs text-ink/60">#{s}</span>)}
        </div>
      </Bento>
    </Link>
  );
}
