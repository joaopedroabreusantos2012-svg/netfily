import {useEffect,useState} from 'react';
import {Menu,X} from 'lucide-react';
import {profile} from '../data';
const links=[['inicio','Início'],['sobre','Sobre'],['habilidades','Habilidades'],['projetos','Projetos'],['contato','Contato']];
export default function Header(){const [open,setOpen]=useState(false);const [active,setActive]=useState('inicio');const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{const update=()=>{setScrolled(window.scrollY>24);let current='inicio';for(const [id] of links){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=150)current=id;}setActive(current)};update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);
 return <header className={`header ${scrolled?'scrolled':''}`}><nav className="container nav" aria-label="Navegação principal"><a href="#inicio" className="brand" aria-label="Voltar ao início" onClick={()=>setOpen(false)}><img src="/favicon.svg" width="34" height="34" alt=""/><span>{profile.brand}<b>.</b></span></a><button className="menu-toggle" aria-expanded={open} aria-controls="nav-links" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div id="nav-links" className={`nav-links ${open?'open':''}`}>{links.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)} aria-current={active===id?'location':undefined} className={active===id?'active':''}>{label}</a>)}</div></nav></header>
}
