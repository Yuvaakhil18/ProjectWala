import { Bento, Eyebrow } from "@/components/ui/Bento";

const titles: Record<string, string> = {
  clients: "Clients",
  quotations: "Quotations",
  projects: "Projects",
  portfolio: "Portfolio",
  settings: "Settings",
};

export function generateStaticParams() {
  return Object.keys(titles).map((section) => ({ section }));
}

export default function AdminSection({ params }: { params: { section: string } }) {
  const title = titles[params.section] ?? "Coming soon";
  return (
    <>
      <Eyebrow>Admin</Eyebrow>
      <h1 className="h-section mt-2">{title}</h1>
      <Bento className="!p-10 text-center">
        <p className="font-display text-2xl">Module scaffolded</p>
        <p className="mt-2 text-sm text-mute">This section is planned for the next phase and will connect to the FastAPI backend.</p>
      </Bento>
    </>
  );
}
