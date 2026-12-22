import Link from "next/link";
import { Logo } from "@/components/site/Logo";

const items = [
  { href: "/admin", label: "Overview", icon: "◆" },
  { href: "/admin/inquiries", label: "Inquiries", icon: "▣" },
  { href: "/admin/clients", label: "Clients", icon: "○" },
  { href: "/admin/quotations", label: "Quotations", icon: "▤" },
  { href: "/admin/projects", label: "Projects", icon: "◇" },
  { href: "/admin/portfolio", label: "Portfolio", icon: "◐" },
  { href: "/admin/settings", label: "Settings", icon: "□" },
];

export function AdminSidebar() {
  return (
    <aside className="bento h-fit md:sticky md:top-6 md:w-60 md:shrink-0 !p-5">
      <Link href="/admin"><Logo /></Link>
      <nav className="mt-8 grid gap-1" aria-label="Admin">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-ink/80 transition hover:bg-ivory hover:text-editorial">
            <span className="w-4 text-center text-editorial">{i.icon}</span>
            {i.label}
          </Link>
        ))}
      </nav>
      <Link href="/" className="mt-8 block text-xs text-mute hover:text-editorial">← View public site</Link>
    </aside>
  );
}
