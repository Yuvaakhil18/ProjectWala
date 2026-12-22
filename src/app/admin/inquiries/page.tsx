import { sampleInquiries, statusTone } from "@/lib/data";
import { Bento, Eyebrow } from "@/components/ui/Bento";

export default function InquiriesPage() {
  return (
    <>
      <div>
        <Eyebrow>Inquiry management</Eyebrow>
        <h1 className="h-section mt-2">Inquiries</h1>
        <p className="mt-1 text-sm text-mute">Sample rows for layout. Search, filters and status updates connect to the API in the next phase.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sampleInquiries.map((i) => (
          <Bento key={i.id} interactive className="flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-mono text-mute">{i.id}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusTone[i.status]}`}>{i.status}</span>
            </div>
            <h3 className="mt-4 font-display text-xl">{i.title}</h3>
            <p className="text-sm text-mute">{i.name} · {i.email}</p>
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-xs">
              <div><dt className="text-mute">Domain</dt><dd className="mt-1 font-medium">{i.domain}</dd></div>
              <div><dt className="text-mute">Budget</dt><dd className="mt-1 font-medium">{i.budget}</dd></div>
              <div><dt className="text-mute">Deadline</dt><dd className="mt-1 font-medium">{i.deadline}</dd></div>
            </dl>
          </Bento>
        ))}
      </div>
    </>
  );
}
