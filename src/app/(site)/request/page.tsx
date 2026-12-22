import { Eyebrow } from "@/components/ui/Bento";
import { RequestForm } from "./RequestForm";

export const metadata = { title: "Request a project — ProjectWala" };

export default function RequestPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <Eyebrow>Inquiry</Eyebrow>
        <h1 className="h-display mt-3">Request a project</h1>
        <p className="mt-4 max-w-xl text-mute">Tell us what you want to build. The more detail you give, the more accurate the quotation.</p>
      </div>
      <RequestForm />
    </div>
  );
}
