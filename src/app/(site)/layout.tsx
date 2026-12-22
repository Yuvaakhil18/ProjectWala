import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="site-content mx-auto max-w-6xl px-4 pt-10 md:pt-14">{children}</main>
      <Footer />
    </>
  );
}
