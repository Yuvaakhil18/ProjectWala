import Link from "next/link";
import { sampleInquiries, statusTone, projects } from "@/lib/data";
import { Bento, Eyebrow } from "@/components/ui/Bento";
import { StatCard } from "@/components/admin/StatCard";

export default function AdminOverview() {
  const newCount = sampleInquiries.filter((i) => i.status === "New").length;
  const active = projects.filter((p) => p.status === "In progress").length;
  const completed = projects.filter((p) => p.status === "Completed").length;

  return (
    <>
      <div>
        <Eyebrow>Overview</Eyebrow>
        <h1 className="h-section mt-2">Studio dashboard</h1>
        <p className="mt-1 text-sm text-mute">Sample figures shown for layout. Live data arrives with the backend.</p>
      </div>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard solid label="Total inquiries" value={sampleInquiries.length} hint={`${newCount} new this week`} />
        <StatCard label="Active clients" value={4} hint="Across 3 projects" />
        <StatCard label="Pending quotations" value={1} hint="Awaiting response" />
        <StatCard label="Active projects" value={active} hint={`${completed} completed`} />
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <Bento span="xl:col-span-2" className="!p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent inquiries</h2>
            <Link href="/admin/inquiries" className="text-sm text-editorial hover:underline">View all →</Link>
          </div>
          <ul className="mt-5 divide-y divide-line">
            {sampleInquiries.slice(0, 4).map((i) => (
              <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{i.title}</p>
                  <p className="text-xs text-mute">{i.name} · {i.received}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusTone[i.status]}`}>{i.status}</span>
              </li>
            ))}
          </ul>
        </Bento>

        <Bento solid className="flex flex-col justify-between">
          <div>
            <p className="eyebrow !text-paper/75">Pipeline</p>
            <p className="mt-3 font-display text-2xl">Inquiry → Discussion → Quotation → Development → Delivery</p>
          </div>
          <div className="mt-8 space-y-3">
            {[["Discussion", 2], ["Quotation", 1], ["Development", 2]].map(([label, n]) => (
              <div key={label as string}>
                <div className="flex justify-between text-xs"><span>{label}</span><span>{n}</span></div>
                <div className="mt-1.5 h-1.5 rounded-full bg-paper/25"><div className="h-full rounded-full bg-paper" style={{ width: `${(Number(n) / 5) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Bento>
      </section>
    </>
  );
}
