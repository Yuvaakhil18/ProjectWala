"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { StudioField } from "./StudioField";
import { Eyebrow } from "@/components/ui/Bento";

const chapters = [
  { title:"Imagine", heading:"Start with a problem.", text:"Bring a research paper, a campus challenge or a rough idea. Together we identify the users, the problem and a practical scope.", parts:["Research question","User needs","Project brief"] },
  { title:"Design", heading:"Shape the experience.", text:"Map the user journey and review a prototype. Your feedback guides the interface and feature decisions.", parts:["User journey","Screen designs","Prototype review"] },
  { title:"Build", heading:"Connect the pieces.", text:"Develop the interface, API and database in milestones. Understand the code and see each feature come together.", parts:["Interface","Application logic","Database"] },
  { title:"Deliver", heading:"Present with confidence.", text:"Test the application and prepare your walkthrough, documentation and deployment handover.", parts:["Test results","Documentation","Project demo"] },
];
function PhaseDiagram({ phase }: { phase: number }) {
  const labels = [["Research", "Needs", "Brief"], ["Journey", "Screens", "Review"], ["Interface", "API", "Database"], ["Tests", "Docs", "Demo"]][phase];
  return <svg className="phase-diagram" viewBox="0 0 420 135" role="img" aria-label={`${labels.join(" to ")} workflow`}>
    <path d="M100 57H320" stroke="#a6cde4" strokeWidth="2" strokeDasharray="5 5"/>
    {labels.map((label,i)=><g key={label} transform={`translate(${i*145+8} 13)`}>
      <rect width="112" height="91" rx="9" fill="#28638a" stroke="#7daac6"/>
      {phase===0 ? <g stroke="#d7eaf5" strokeWidth="2" fill="none"><rect x="39" y="13" width="34" height="35" rx="3"/><path d="M46 22H66M46 29H66M46 36H59"/></g> :
       phase===1 ? <g stroke="#d7eaf5" strokeWidth="2" fill="none"><rect x="32" y="13" width="48" height="34" rx="4"/><path d="M32 22H80M39 29H53V40H39ZM59 29H73M59 36H73"/></g> :
       phase===2 ? <g stroke="#d7eaf5" strokeWidth="2" fill="none"><rect x="34" y="14" width="44" height="32" rx="4"/><path d="M46 24L40 30 46 36M66 24L72 30 66 36M59 22L52 38"/></g> :
       <g stroke="#d7eaf5" strokeWidth="2" fill="none"><rect x="38" y="13" width="36" height="35" rx="4"/><path d="M44 24L48 28 54 20M58 24H68M44 36L48 40 54 32M58 36H68"/></g>}
      <text x="56" y="72" fill="#f1f7fa" fontSize="13" textAnchor="middle">{label}</text>
    </g>)}
  </svg>;
}
export function BuildJourney() {
  const [active,setActive]=useState(0);
  const refs=useRef<(HTMLElement|null)[]>([]);
  useEffect(()=>{
    const update=()=>{ const line=window.innerHeight*.38; let current=0; refs.current.forEach((el,i)=>{if(el && el.getBoundingClientRect().top<=line)current=i}); setActive(current); };
    update(); window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update); return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
  },[]);
  const chapter=chapters[active];
  return <section className="journey-section"><div className="journey-heading"><Eyebrow>The development journey</Eyebrow><h2>From idea to application.</h2><Link href="/how-it-works">See our process ↗</Link></div><div className="journey-layout"><div className="journey-visual"><div className="journey-window"><StudioField kind="topology"/><div className="blueprint-bar"><span>● ● ●</span><span>PROJECT WORKSPACE / 0{active+1}</span></div><div className="journey-art"><PhaseDiagram phase={active}/><span>{chapter.title.toUpperCase()} PHASE</span>{chapter.parts.map((p,i)=><div className="journey-part" key={p}><b>0{i+1}</b>{p}</div>)}</div></div></div><div>{chapters.map((c,i)=><article key={c.title} ref={el=>{refs.current[i]=el}} className={`journey-chapter ${active===i?"is-active":""}`}><span className="scene-number">0{i+1} / 04</span><h3>{c.title}.</h3><h4>{c.heading}</h4><p>{c.text}</p><div className="mobile-chapter-parts">{c.parts.join(' → ')}</div></article>)}</div></div></section>;
}
