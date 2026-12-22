"use client";
import { useEffect, useRef, useState } from "react";

const chapters = [
 ['Define','A clear beginning.','Bring a research paper or a problem you care about. Together we define the users, requirements and a realistic scope.'],
 ['Design','See your idea take shape.','Review user journeys and interface prototypes before development begins. Your feedback shapes the experience.'],
 ['Develop','Build. Test. Understand.','Connect the interface, application logic and database in milestones, with code walkthroughs and testing throughout.'],
 ['Deliver','Present with confidence.','Prepare your demonstration, documentation and deployment with the handover agreed in your project scope.'],
];
export function HomeChapters() {
 const root=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 useEffect(()=>{
  let frame=0;
  const measure=()=>{frame=0;const panels=root.current?.querySelectorAll<HTMLElement>('[data-chapter]');if(!panels)return;let best=0;let distance=Infinity;panels.forEach((p,i)=>{const r=p.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-window.innerHeight/2);if(d<distance){best=i;distance=d}});setActive(best)};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};
  measure();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)};
 },[]);
 return <section id="process" className="process-ledger"><h2>How we work</h2><div ref={root}>{chapters.map(([label,title,description],i)=><article key={label} data-chapter className={active===i?'current':''}><small>{label}</small><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>;
}export function HomeServices(){return <section id="services" aria-label="Services for students" className="home-services"><div className="services-heading"><span>02 / HOW WE HELP</span><h2>Good work needs<br/><em>good support.</em></h2></div><div className="services-grid">{[
 ['Development','From concept to application.','Custom web applications, AI prototypes and research-inspired projects, with scope and milestones agreed together.'],
 ['Mentoring','Build your understanding.','Code reviews, debugging support and practical guidance that help you develop your own skills.'],
 ['Handover','Ready beyond the demo.','Documentation, code walkthroughs and deployment assistance for a confident project presentation.'],
].map(([label,title,description])=><article className="service-entry" key={label}><small>{label}</small><h3>{title}</h3><p>{description}</p></article>)}</div></section>}


