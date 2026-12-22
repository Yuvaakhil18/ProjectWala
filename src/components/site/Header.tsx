"use client";

import Link from "next/link";
import { Logo } from "./Logo";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-line bg-paper/90 px-5 py-3 shadow-bento backdrop-blur">
        <Link href="/" aria-label="ProjectWala home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-1.5 text-sm text-ink/80 transition hover:bg-ivory hover:text-editorial">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/request" className="btn-primary whitespace-nowrap !py-2 !px-4">Start a project</Link>
      </div>
      <details onClick={event => { if ((event.target as HTMLElement).closest("a")) event.currentTarget.open = false; }} onKeyDown={event => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }} className="group relative mx-auto mt-2 max-w-6xl lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-line bg-paper px-4 text-sm">Menu <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span></summary>
        <nav className="absolute inset-x-0 top-full mt-2 grid max-h-[60vh] gap-1 overflow-y-auto rounded-bento border border-line bg-paper p-2" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-sm hover:bg-ivory">{item.label}</Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
