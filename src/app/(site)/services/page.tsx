import Link from "next/link";
import { services } from "@/lib/data";
import { Bento, Eyebrow } from "@/components/ui/Bento";

export const metadata = { title: "Services — ProjectWala" };

export default function ServicesPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>Services</Eyebrow>
        <h1 className="h-display mt-3">Development, consulting and mentoring</h1>
        <p className="mt-4 max-w-xl text-mute">Choose a single service or a full project engagement from idea to deployment.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-4">
        {services.map((s, i) => (
          <Bento key={s.title} interactive span={i === 0 ? "md:col-span-2 md:row-span-2" : ""} className={i === 0 ? "flex flex-col justify-between" : ""}>
            <p className="font-display text-3xl text-editorial">{s.icon}</p>
            <div className="mt-6">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.body}</p>
            </div>
          </Bento>
        ))}
      </div>
      <Bento solid className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="font-display text-2xl">Not sure which service fits?</p>
        <Link href="/contact" className="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-editorial">Talk to us</Link>
      </Bento>
    </div>
  );
}
