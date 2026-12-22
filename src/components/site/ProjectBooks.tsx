"use client";
import dynamic from "next/dynamic";
const Books = dynamic(() => import('@designcodeio/threeui/components/BestsellersBookShowcase').then(m=>m.BestsellersBookShowcase), {ssr:false});
export function ProjectBooks() {
 return <section className="project-books" aria-label="Explore our project books"><Books style={{width:'100%',height:'100%'}}/><p className="books-hint">Select a book to explore the project. Move your pointer to turn the covers.</p></section>;
}
