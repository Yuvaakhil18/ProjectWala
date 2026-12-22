"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ProjectArtwork } from "./ProjectArtwork";
const TopologyField = dynamic(() => import("@designcodeio/threeui/components/TopologyField").then(m => m.TopologyField), { ssr: false });

const scenes = [
  { name: "Traffic Analysis", type: "Mobility platform", slug: "traffic-analysis", caption: "Road conditions & route activity" },
  { name: "Learning Agent", type: "AI learning platform", slug: "learning-agent", caption: "Guided lessons & practice" },
  { name: "Funds Transparency", type: "Civic data platform", slug: "institutional-funds-transparency", caption: "Budget allocation explorer" },
];

export function ProjectStage() {
  const [active, setActive] = useState(0);
  const scene = scenes[active];
  return <div className="project-showcase">
    <div className="showcase-topology" aria-hidden="true"><TopologyField mode="light" hue={205} saturation={0.7} brightness={1}/></div>
    <div className="showcase-window" key={scene.slug}>
      <div className="showcase-bar"><span className="window-dots"><i/><i/><i/></span><span>PROJECT PREVIEW</span></div>
      <div className="showcase-art"><ProjectArtwork project={scene.slug}/></div>
      <div className="showcase-caption"><div><small>{scene.type}</small><h2>{scene.name}</h2></div><Link href={`/projects/${scene.slug}`} aria-label={`View ${scene.name}`}>↗</Link></div>
    </div>
    <div className="showcase-controls"><div aria-label="Choose project preview">{scenes.map((s,i)=><button key={s.slug} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}>{String(i+1).padStart(2,'0')}<span className="sr-only"> {s.name}</span></button>)}</div><span>Concept illustration</span></div>
  </div>;
}
