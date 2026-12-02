import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '../data';
export function Loader(){
 const [show,setShow]=useState(true); const reduced=useReducedMotion();
 useEffect(()=>{const t=window.setTimeout(()=>setShow(false),reduced?0:650);return()=>clearTimeout(t)},[reduced]);
 return <AnimatePresence>{show&&<motion.div className="loader" aria-hidden="true" exit={{opacity:0}} transition={{duration:.25}}><div className="loader-name">{profile.loader}<span>.</span></div><div className="loader-track"><i/></div></motion.div>}</AnimatePresence>;
}
export function Typing(){
 const reduced=useReducedMotion();const [word,setWord]=useState(0);const [count,setCount]=useState(0);const [back,setBack]=useState(false);
 useEffect(()=>{if(reduced)return;const current=profile.words[word];let delay=back?48:90;let update:()=>void;
 if(!back&&count===current.length){delay=1600;update=()=>setBack(true)}else if(back&&count===0){delay=220;update=()=>{setBack(false);setWord((word+1)%profile.words.length)}}else{update=()=>setCount(count+(back?-1:1))}
 const t=window.setTimeout(update,delay);return()=>clearTimeout(t)},[word,count,back,reduced]);
 return <span className="typing"><span className="sr-only">Desenvolvimento, Minecraft, Plugins e Tecnologia</span><span aria-hidden="true">{reduced?profile.words[0]:profile.words[word].slice(0,count)}<i/></span></span>;
}
export function Atmosphere(){
 return <div className="atmosphere" aria-hidden="true">{Array.from({length:24},(_,i)=><span key={i} style={{left:`${(i*47+13)%100}%`,top:`${(i*29+7)%100}%`,animationDelay:`${-(i%9)}s`,opacity:.15+(i%4)*.09}}/>)}</div>;
}
export function Cursor(){
 useEffect(()=>{if(!window.matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)').matches)return;const cursor=document.getElementById('cursor-halo');if(!cursor)return;
 const move=(e:PointerEvent)=>{cursor.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`;cursor.style.opacity='1'};const hide=()=>{cursor.style.opacity='0'};window.addEventListener('pointermove',move);document.documentElement.addEventListener('pointerleave',hide);return()=>{window.removeEventListener('pointermove',move);document.documentElement.removeEventListener('pointerleave',hide)}},[]);
 return <div id="cursor-halo" aria-hidden="true"><i/></div>;
}
