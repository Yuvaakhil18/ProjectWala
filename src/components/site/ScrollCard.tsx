"use client";
// Adapted from Skiper UI's Skiper16 StickyCard_001.
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ReactNode, useRef } from 'react';

export function ScrollCard({children}:{children:ReactNode}) {
 const target=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target,offset:['start end','start start']});
 const scale=useTransform(scrollYProgress,[0,1],[.94,1]);
 const reduced=useReducedMotion();
 return <motion.div ref={target} style={{scale:reduced?1:scale,transformOrigin:'center top'}}>{children}</motion.div>;
}
