import { Eyebrow } from "@/components/ui/Bento";
import { ProjectsExplorer } from "./ProjectsExplorer";

export const metadata = { title: "Projects — ProjectWala" };

export default function ProjectsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>Portfolio</Eyebrow>
        <h1 className="h-display mt-3">Projects</h1>
        <p className="mt-4 max-w-xl text-mute">Browse work by domain or technology. Each project shows the problem, the solution and the stack.</p>
      </div>
      <ProjectsExplorer />
    </div>
  );
}
