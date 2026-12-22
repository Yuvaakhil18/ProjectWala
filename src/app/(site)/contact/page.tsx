import Link from "next/link";
import { faqs } from "@/lib/data";
import { Bento, Eyebrow } from "@/components/ui/Bento";

export const metadata = { title: "Contact — ProjectWala" };

export default function ContactPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>Contact</Eyebrow>
        <h1 className="h-display mt-3">Let’s talk.</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <Bento solid className="flex flex-col justify-between">
          <p className="eyebrow !text-paper/75">Email</p>
          <a href="mailto:projectwala45@gmail.com" className="mt-3 font-display text-2xl break-all hover:underline">projectwala45@gmail.com</a>
          <p className="mt-4 text-sm text-paper/80">Email us with your questions.</p>
        </Bento>
        <Bento className="md:col-span-2">
          <p className="eyebrow">Have a project?</p>
          <p className="mt-3 text-mute">The request form captures the details we need to quote your project accurately.</p>
          <Link href="/request" className="btn-primary mt-6">Open request form</Link>
        </Bento>
      </div>
      <section>
        <Eyebrow>FAQ</Eyebrow>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {faqs.map((f) => (
            <Bento key={f.q}><h2 className="font-semibold">{f.q}</h2><p className="mt-2 text-sm leading-relaxed text-mute">{f.a}</p></Bento>
          ))}
        </div>
      </section>
    </div>
  );
}
