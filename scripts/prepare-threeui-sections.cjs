const fs=require('node:fs');
let source=fs.readFileSync('node_modules/@designcodeio/threeui/lib-dist/shaders/section-elements/SectionElements.js','utf8');
source='"use client";\n// ThreeUI Community 1.2.0, MIT. License in public/landing-pages.\n'+source;
source=source.replace(/new URL\(("data:[^"]+"), import\.meta\.url\)\.href/g,'$1');
source=source.replace('Made for momentum','Nexora student project studio').replace('Ideas, in motion.','Your ideas. Beautifully built.').replace('A focused interface keeps every action clear and every handoff moving.','Research-inspired projects, development and mentoring. Explore a project below, then build your understanding from the first idea to the final demonstration.');
source=source.replace('A monthly edit of thoughtful interfaces,','Bring your topic, timeline and questions.').replace('practical patterns, and new experiments.','Let’s shape your next project together.');
source=source.replace(/\/\* @__PURE__ \*\/ i\("form",[\s\S]*?\n      \] \}\)/,'e("a", { className: "section-button", href: "/request", children: "Discuss your project ↗" })');
source=source.replaceAll('STAY CURIOUS','NEXORA LABS').replaceAll('Stay curious','Nexora Labs').replace('href: "#privacy", children: "Privacy"','href: "/projects", children: "Projects"').replace('href: "#terms", children: "Terms"','href: "/how-it-works", children: "Our process"').replace('href: "#contact"','href: "/contact"');
fs.mkdirSync('src/components/threeui',{recursive:true});
fs.writeFileSync('src/components/threeui/Sections.js',source);
fs.writeFileSync('src/components/site/StoryHome.tsx',`import { EditorialIntroSection, NewsletterFooterSection } from "@/components/threeui/Sections";
import { ProjectBooks } from "./ProjectBooks";
import Link from "next/link";
export default function StoryHome() {
 return <div className="story-home threeui-studio">
  <EditorialIntroSection className="nexora-editorial" style={{}} />
  <div className="studio-template-actions"><Link href="/request">Discuss your project ↗</Link><Link href="/how-it-works">Explore our process ↗</Link></div>
  <div id="selected-work"><ProjectBooks /></div>
  <NewsletterFooterSection className="nexora-footer" style={{}} />
 </div>;
}`);
