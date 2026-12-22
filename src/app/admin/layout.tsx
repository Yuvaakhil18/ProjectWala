import { AdminSidebar } from "@/components/admin/AdminSidebar";

// NOTE: Authentication is not implemented yet. These routes must be protected
// by server-side auth before any real client data is loaded here.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row">
        <AdminSidebar />
        <div className="min-w-0 flex-1 space-y-6">{children}</div>
      </div>
    </div>
  );
}
