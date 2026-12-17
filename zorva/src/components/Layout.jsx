// import {useState,useEffect} from 'react';import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';import {Menu,X} from 'lucide-react';import {AnimatePresence,motion} from 'framer-motion';
// import {nav,company,products} from '../data/content.js';import {Btn} from './ui.jsx';
// export default function Layout(){const [open,setOpen]=useState(false),[sc,setSc]=useState(false),{pathname,hash}=useLocation();
// useEffect(()=>{const f=()=>setSc(scrollY>20);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
// useEffect(()=>{setOpen(false);if(!hash)scrollTo(0,0);else setTimeout(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}),100)},[pathname,hash]);
// return <>
// <header className={'fixed inset-x-0 top-0 z-50 transition '+(sc?'bg-white/90 shadow-sm backdrop-blur py-3':'bg-white py-5')}><div className="mx-auto flex max-w-7xl items-center justify-between px-6">
// <Link to="/" className="text-xl font-extrabold tracking-wide text-navy">ZORVA <span className="text-gold">VENTURES</span></Link>
// <nav className="hidden gap-8 lg:flex" aria-label="Main">{nav.map(([n,p])=><NavLink key={p} to={p} className={({isActive})=>'ul font-semibold '+(isActive?'text-teal':'text-ink')}>{n}</NavLink>)}</nav>
// <div className="hidden lg:block"><Btn to="/contact">Get In Touch +</Btn></div>
// <button className="lg:hidden" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
// <AnimatePresence>{open&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden bg-white lg:hidden"><div className="flex flex-col gap-4 px-6 py-6">{nav.map(([n,p])=><Link key={p} to={p} className="text-lg font-semibold text-navy">{n}</Link>)}<Btn to="/contact">Get In Touch +</Btn></div></motion.nav>}</AnimatePresence></header>
// <motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}} className="pt-20"><Outlet/></motion.main>
// <footer className="bg-navy px-6 py-16 text-white/80"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
// <div><p className="text-xl tracking-[.14em] text-white"><span className="font-black">ZORVA</span> <span className="font-light text-gold">VENTURES</span></p><p className="mt-4 text-sm">Connecting Indian excellence with global opportunities through verified sourcing and responsible trade.</p></div>
// <div><h4 className="mb-3 font-bold text-white">Links</h4>{nav.map(([n,p])=><Link key={p} to={p} className="block py-1 text-sm hover:text-gold">{n}</Link>)}</div>
// <div><h4 className="mb-3 font-bold text-white">Products</h4>{products.slice(0,5).map(p=><Link key={p.id} to={'/products#'+p.id} className="block py-1 text-sm hover:text-gold">{p.title}</Link>)}</div>
// <div><h4 className="mb-3 font-bold text-white">Contact</h4><p className="text-sm">{company.address}<br/>{company.email}<br/>{company.phone}</p>
// <form onSubmit={e=>e.preventDefault()} className="mt-4 flex gap-2"><input aria-label="Newsletter email" type="email" placeholder="Email" className="w-full rounded-full px-4 py-2 text-sm text-ink"/><button className="rounded-full bg-gold px-4 text-sm font-bold text-navy">Join</button></form>
// <p className="mt-3 text-xs text-white/50">[Social links – add URLs]</p></div></div>
// <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs">© Zorva Ventures · Privacy Policy · Terms &amp; Conditions</p></footer></>}
import {useState,useEffect} from 'react';import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';import {Menu,X} from 'lucide-react';import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {nav,company,products} from '../data/content.js';import {Btn} from './ui.jsx';import logo from '../assets/logo.png';import logoWhite from '../assets/logo-white.png';
// Footer item: slides in from the right when scrolled into view
const FC=({i=0,className='',children})=>{const r=useReducedMotion();return <motion.div className={className} initial={{opacity:0,x:r?0:80}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.7,delay:i*.12,ease:[.22,1,.36,1]}}>{children}</motion.div>};
export default function Layout(){const [open,setOpen]=useState(false),[sc,setSc]=useState(false),{pathname,hash}=useLocation();
useEffect(()=>{const f=()=>setSc(scrollY>20);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
useEffect(()=>{setOpen(false);if(!hash)scrollTo(0,0);else setTimeout(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}),100)},[pathname,hash]);
return <>
<header className={'fixed inset-x-0 top-0 z-50 px-6 transition '+(sc?'bg-white/90 shadow-sm backdrop-blur py-3':'bg-white py-5')}><div className="mx-auto flex max-w-7xl items-center justify-between">
<Link to="/" className="flex items-center gap-3" aria-label="Zorva Ventures home"><img src={logo} alt="Zorva" width="947" height="201" className="h-5 w-auto md:h-7"/><span className="border-l border-navy/20 pl-3 text-[10px] font-semibold uppercase tracking-[.25em] text-mute md:text-xs">Ventures</span></Link>
<nav className="hidden gap-8 lg:flex" aria-label="Main">{nav.map(([n,p])=><NavLink key={p} to={p} className={({isActive})=>'ul font-semibold '+(isActive?'text-teal':'text-ink')}>{n}</NavLink>)}</nav>
<div className="hidden lg:block"><Btn to="/contact">Get In Touch +</Btn></div>
<button className="lg:hidden" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
<AnimatePresence>{open&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden bg-white lg:hidden"><div className="flex flex-col gap-4 py-6">{nav.map(([n,p])=><Link key={p} to={p} className="text-lg font-semibold text-navy">{n}</Link>)}<Btn to="/contact">Get In Touch +</Btn></div></motion.nav>}</AnimatePresence></header>
<motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.5}} className="pt-20"><Outlet/></motion.main>
<footer className="overflow-hidden bg-navy px-6 py-16 text-white/80"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
<FC i={0}><div className="flex items-center gap-3"><img src={logoWhite} alt="Zorva" width="947" height="201" className="h-5 w-auto"/><span className="border-l border-white/20 pl-3 text-[10px] font-semibold uppercase tracking-[.25em] text-gold">Ventures</span></div><p className="mt-4 text-sm">Connecting Indian excellence with global opportunities through verified sourcing and responsible trade.</p></FC>
<FC i={1}><h4 className="mb-3 font-bold text-white">Links</h4>{nav.map(([n,p])=><Link key={p} to={p} className="block py-1 text-sm hover:text-gold">{n}</Link>)}</FC>
<FC i={2}><h4 className="mb-3 font-bold text-white">Products</h4>{products.slice(0,5).map(p=><Link key={p.id} to={'/products#'+p.id} className="block py-1 text-sm hover:text-gold">{p.title}</Link>)}</FC>
<FC i={3}><h4 className="mb-3 font-bold text-white">Contact</h4><p className="text-sm">{company.address}<br/>{company.email}<br/>{company.phone}</p>
<form onSubmit={e=>e.preventDefault()} className="mt-4 flex gap-2"><input aria-label="Newsletter email" type="email" placeholder="Email" className="w-full rounded-full px-4 py-2 text-sm text-ink"/><button className="rounded-full bg-gold px-4 text-sm font-bold text-navy">Join</button></form>
<p className="mt-3 text-xs text-white/50">[Social links – add URLs]</p></FC></div>
<FC i={4} className="mx-auto mt-12 max-w-7xl"><p className="border-t border-white/10 pt-6 text-xs">© Zorva Ventures · Privacy Policy · Terms &amp; Conditions</p></FC></footer></>}