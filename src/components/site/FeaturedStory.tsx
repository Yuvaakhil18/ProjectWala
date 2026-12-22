"use client";
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
const projects=[['traffic-analysis','Traffic Analysis','Understand the road ahead.','Map traffic patterns, report potholes and bring repair priorities into view.'],['learning-agent','Learning Agent','A document becomes a lesson.','Upload a PDF, approve a learning path and practise with guided questions and feedback.'],['institutional-funds-transparency','Funds Transparency','Follow every allocation.','Explore how institutional budgets reach departments, projects and vendors.']];
export function FeaturedStory(){
 const root=useRef<HTMLDivElement>(null);const [active,setActive]=useState(0);
 useEffect(()=>{let frame=0;const update=()=>{frame=0;const els=root.current?.querySelectorAll<HTMLElement>('[data-scene]');let index=0;els?.forEach((el,i)=>{if(el.getBoundingClientRect().top<window.innerHeight*.55)index=i});setActive(index)};const tick=()=>{if(!frame)frame=requestAnimationFrame(update)};update();window.addEventListener('scroll',tick,{passive:true});return()=>{window.removeEventListener('scroll',tick);cancelAnimationFrame(frame)}},[]);
 const questions = ['Which street needs repair first?', 'Can I practise what I just read?', 'Where did the school budget go?'];
 return <section className="comic-story" id="featured" ref={root} aria-label="Project stories">
   {projects.map(([slug,name,title,copy],i)=><article key={slug} data-scene id={`feature-${i}`} className={active===i?'comic-panel current':'comic-panel'}>
     <figure><Image src={`/${slug}.jpg`} width={960} height={640} sizes="(max-width:800px) 92vw, 50vw" alt={['City street and passing traffic','Taking notes while studying','Reviewing financial documents'][i]}/><figcaption>{questions[i]}</figcaption></figure>
     <div className="comic-caption"><small>{name}</small><h2>{title}</h2><p>{copy}</p><Link href={`/projects/${slug}`}>Explore project ↗</Link></div>
   </article>)}
 </section>
}
