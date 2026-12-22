import type { Metadata } from "next";
import "./globals.css";
import "@designcodeio/threeui/style.css";

export const metadata: Metadata = {
  title: "ProjectWala — Ideas. Engineered. Delivered.",
  description: "An independent technology studio turning software ideas into delivered projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
