import Link from "next/link";
import { steps } from "@/lib/data";
import { Bento, Eyebrow } from "@/components/ui/Bento";

export const metadata = { title: "How it works — ProjectWala" };

export default function HowItWorksPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>Process</Eyebrow>
        <h1 className="h-display mt-3">How it works</h1>
        <p className="mt-4 max-w-xl text-mute">Every project follows the same five stages, so you always know what happens next.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-5">
        {steps.map((s, i) => (
          <Bento key={s.n} interactive className={i === 0 ? "md:col-span-2" : ""}>
            <p className="font-display text-4xl text-editorial">{s.n}</p>
            <h2 className="mt-6 text-lg font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">{s.body}</p>
          </Bento>
        ))}
      </div>
      <Bento solid className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="font-display text-2xl">Ready for stage one?</p>
        <Link href="/request" className="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-editorial">Start a project</Link>
      </Bento>
    </div>
  );
}
