"use client";
import {motion,useScroll,useSpring,useTransform,useReducedMotion} from 'motion/react';
import {useRef} from 'react';

export function VolumeScene(){
 const stage=useRef<HTMLDivElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:stage,offset:['start start','end start']});
 const turn=useTransform(scrollYProgress,[0,1],[-22,24]);
 const tilt=useSpring(-13,{stiffness:90,damping:18});
 const {scrollYProgress:page}=useScroll();
 // Motion Primitives ScrollProgress, adapted to the studio palette.
 const progress=useSpring(page,{stiffness:200,damping:50,restDelta:.001});
 return <div className="volume-scene" ref={stage} onPointerMove={e=>{const bounds=e.currentTarget.getBoundingClientRect();tilt.set(-13+12*((e.clientX-bounds.left)/bounds.width-.5))}} onPointerLeave={()=>tilt.set(-13)}>
 <motion.div aria-hidden="true" className="reading-progress" style={{scaleX:reduced?page:progress}}/>
 <motion.div className="volume-rig" style={{rotateY:reduced?-22:turn,rotateX:reduced?-13:tilt}} aria-label="Three-dimensional project field manuals">
 {['Traffic Analysis','Learning Agent','Funds Transparency'].map((title,i)=><div key={title} className={`volume volume-${i}`}><div className="vol-cover"><small>ProjectWala Field Manuals</small><strong>{title}</strong><div className="vol-print"/><span>Studio edition · 0{i+1}</span></div><div className="vol-pages"/><div className="vol-spine">{title}</div><div className="vol-top"/><div className="vol-bottom"/><div className="vol-back"/></div>)}
 </motion.div></div>;
}
