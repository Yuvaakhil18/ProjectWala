import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Bento, Chip, Eyebrow } from "@/components/ui/Bento";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="space-y-6 pb-10">
      <Link href="/projects" className="text-sm text-mute hover:text-editorial">← All projects</Link>

      <section className="grid gap-5 md:grid-cols-3">
        <Bento span="md:col-span-2" className="!p-8 md:!p-10">
          <div className="flex flex-wrap gap-2"><Chip>{project.domain}</Chip><Chip>{project.status}</Chip></div>
          <h1 className="h-display mt-5 !text-4xl md:!text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-mute">{project.summary}</p>
        </Bento>
        <Bento solid className="flex flex-col justify-between">
          <div>
            <p className="eyebrow !text-paper/75">Stack</p>
            <ul className="mt-3 space-y-1 text-sm">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="mt-8 grid gap-2">
            {project.demoUrl && <a href={project.demoUrl} className="rounded-full bg-paper px-4 py-2.5 text-center text-sm font-medium text-editorial">Live demo</a>}
            {project.repoUrl && <a href={project.repoUrl} className="rounded-full border border-paper/40 px-4 py-2.5 text-center text-sm">Repository</a>}
          </div>
        </Bento>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <Bento><Eyebrow>Problem</Eyebrow><p className="mt-3 leading-relaxed text-ink/85">{project.problem}</p></Bento>
        <Bento><Eyebrow>Solution</Eyebrow><p className="mt-3 leading-relaxed text-ink/85">{project.solution}</p></Bento>
        <Bento span="md:col-span-2">
          <Eyebrow>Features</Eyebrow>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.features.map((f) => <li key={f} className="rounded-2xl border border-line bg-ivory/60 px-4 py-3 text-sm">{f}</li>)}
          </ul>
        </Bento>
      </section>

      <section className="pt-6">
        <Eyebrow>More work</Eyebrow>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {others.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`}>
              <Bento interactive className="h-full"><Chip>{p.domain}</Chip><h3 className="mt-4 font-display text-xl">{p.title}</h3></Bento>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
