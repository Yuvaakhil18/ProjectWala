import { Bento, Eyebrow } from "@/components/ui/Bento";

export const metadata = { title: "About — ProjectWala" };

export default function AboutPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>About the studio</Eyebrow>
        <h1 className="h-display mt-3">Independent, focused, practical.</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <Bento span="md:col-span-2 md:row-span-2" className="!p-8">
          <Eyebrow>Mission</Eyebrow>
          <p className="mt-4 font-display text-2xl leading-snug md:text-3xl">We help people turn software ideas into working products that people can actually use.</p>
          <p className="mt-6 leading-relaxed text-mute">ProjectWala is an independent technology studio. We work mostly with college students and individuals who have a clear idea and need experienced hands to build it well.</p>
        </Bento>
        <Bento solid><p className="eyebrow !text-paper/75">Approach</p><p className="mt-4 text-sm leading-relaxed text-paper/90">Scope first. Written quotations. Milestones you can see. Code you own.</p></Bento>
        <Bento><p className="eyebrow">Capabilities</p><p className="mt-4 text-sm leading-relaxed text-mute">Next.js, React, TypeScript, Tailwind, Python, FastAPI, PostgreSQL, and deployment on Vercel and managed hosting.</p></Bento>
      </div>
    </div>
  );
}
