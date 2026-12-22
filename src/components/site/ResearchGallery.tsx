"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectArtwork } from "./ProjectArtwork";

const projects = [
  ["traffic-analysis", "Traffic Analysis"],
  ["learning-agent", "Learning Agent"],
  ["institutional-funds-transparency", "Funds Transparency"],
];

export function ResearchGallery() {
  const [active, setActive] = useState(0);
  const [slug, name] = projects[active];
  return <div className="research-project-preview">
    <div className="research-project-art"><ProjectArtwork project={slug}/></div>
    <div className="research-project-footer"><Link href={`/projects/${slug}`}>{name} ↗</Link><div>{projects.map(([id,title],i)=><button key={id} type="button" aria-label={`Show ${title}`} aria-pressed={i===active} onClick={()=>setActive(i)}>{i+1}</button>)}</div></div>
  </div>;
}
