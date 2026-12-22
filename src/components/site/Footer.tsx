import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-6xl px-4 pb-10">
      <div className="bento-solid grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm text-paper/80">Ideas. Engineered. Delivered. An independent technology studio.</p>
        </div>
        <div>
          <p className="eyebrow !text-paper/70">Studio</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/projects" className="hover:underline">Projects</Link></li>
            <li><Link href="/services" className="hover:underline">Services</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-paper/70">Start</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/request" className="hover:underline">Request a project</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-mute">© {new Date().getFullYear()} ProjectWala</p>
    </footer>
  );
}
