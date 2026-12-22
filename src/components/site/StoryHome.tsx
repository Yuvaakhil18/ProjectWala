import { ProjectBooks } from "./ProjectBooks";
import Link from "next/link";
import { HomeChapters, HomeServices } from "./HomeChapters";
import { VolumeScene } from "./VolumeScene";
import { FeaturedStory } from "./FeaturedStory";
import "./comic.css";
import { HomeScroll } from "./HomeScroll";
import { ScrollCard } from "./ScrollCard";
export default function StoryHome() {
 return <div className="story-home threeui-studio">
  <HomeScroll />
  <section className="award-hero">
    <div className="award-hero-copy"><span className="award-kicker">PROJECTWALA / STUDENT PROJECT STUDIO</span><h1>Student projects,<br/><em>built with direction.</em></h1><p>Research, design and development support for students building ambitious projects.</p><div className="award-actions"><Link href="/request">Start a project ↗</Link><Link href="#featured">View the work ↓</Link></div></div>
    <VolumeScene />
  </section>
  <FeaturedStory />
  <div id="selected-work" className="books-section"><div className="section-intro"><span>01 / PROJECT LIBRARY</span><h2>Open a direction.</h2><p>Three project ideas, presented as field manuals. Choose one to explore the problem, the workflow and the path to a working application.</p></div><ProjectBooks /></div>
  <ScrollCard><HomeServices /></ScrollCard>
  <HomeChapters />
  <section className="studio-approach"><span>THE STUDIO APPROACH</span><h2>Make it work.<br/>Understand how.</h2><p>Build a meaningful project with a clear scope, regular reviews and explanations along the way. We help you connect research to practical decisions and prepare for a confident demonstration.</p></section>
  <section className="award-cta"><span>READY WHEN YOU ARE</span><h2>Bring the problem.<br/><em>We’ll build the path.</em></h2><Link href="/request">Discuss your project ↗</Link></section>
  <footer className="studio-footer">
    <Link className="studio-footer-brand" href="/">ProjectWala</Link>
    <span>© 2026 ProjectWala</span>
    <nav aria-label="Footer"><Link href="/projects">Projects</Link><Link href="/how-it-works">Our process</Link><Link href="/contact">Contact</Link></nav>
  </footer>
 </div>;
}

