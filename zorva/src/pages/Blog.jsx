// import {Link,useParams} from 'react-router-dom';import {Section,Heading,Photo,Reveal} from '../components/ui.jsx';import {posts} from '../data/content.js';
// export function Blog(){document.title='Insights | Zorva Ventures';const [f,...rest]=posts;return <Section><Heading eyebrow="Blog">Insights on Trade, Sourcing & Export</Heading>
// <Link to={'/blog/'+f.slug} className="mt-12 grid items-center gap-8 md:grid-cols-2"><Photo label="Featured article" className="aspect-video"/><div><p className="text-sm font-bold text-teal">Featured · {f.tag}</p><h3 className="mt-2 text-3xl font-extrabold text-navy">{f.title}</h3><p className="mt-3 text-mute">{f.text}</p></div></Link>
// <div className="mt-16 grid gap-6 md:grid-cols-3">{rest.map(p=><Reveal key={p.slug}><Link to={'/blog/'+p.slug} className="block"><Photo label={p.title} className="aspect-video"/><p className="mt-3 text-xs font-bold text-teal">{p.tag}</p><h3 className="font-bold text-navy">{p.title}</h3></Link></Reveal>)}</div></Section>}
// export function Post(){const p=posts.find(x=>x.slug===useParams().slug)||posts[0];document.title=p.title+' | Zorva Ventures';return <Section><article className="mx-auto max-w-3xl"><p className="text-sm font-bold text-teal">{p.tag}</p><h1 className="mt-2 text-4xl font-extrabold text-navy">{p.title}</h1><Photo label="Cover image" className="my-8 aspect-video"/><p className="text-lg text-mute">{p.text}</p><Link to="/blog" className="ul mt-8 inline-block font-bold text-teal">← All articles</Link></article></Section>}
import {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Section,Heading,Photo,Reveal,Btn} from '../components/ui.jsx';
import {posts,author} from '../data/content.js';
const fmt=(d,y)=>new Date(d).toLocaleDateString('en-GB',y?{day:'2-digit',month:'long',year:'numeric'}:{day:'2-digit',month:'long'});
const cats=[...new Set(posts.map(p=>p.tag))];
const Meta=({p,year})=><div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-mute"><span>{fmt(p.date,year)}</span><span>By {author}</span><span className="rounded-full bg-navy/10 px-3 py-1 font-bold uppercase tracking-wide text-teal">{p.tag}</span></div>;
const Box=({title,children})=><div className="rounded-3xl bg-ivory p-6"><h3 className="text-lg font-extrabold text-navy">{title}</h3><div className="mt-4">{children}</div></div>;
const Recent=({skip})=><Box title="Recent Articles"><ul className="space-y-4">{posts.filter(p=>p.slug!==skip).slice(0,3).map(p=><li key={p.slug}><Link to={'/blog/'+p.slug} className="group flex gap-3"><img src={p.img} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover"/><span><span className="block text-xs text-mute">{fmt(p.date,true)}</span><span className="text-sm font-bold text-navy group-hover:text-teal">{p.title}</span></span></Link></li>)}</ul></Box>;
const CallBack=()=><div className="rounded-3xl bg-navy p-6 text-white"><h3 className="text-lg font-extrabold">Request a Call Back</h3><p className="mt-2 text-sm text-white/70">Your trusted partner for verified sourcing and seamless exports.</p><div className="mt-5"><Link to="/contact" className="inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy transition hover:-translate-y-0.5">Contact Us</Link></div></div>;
export function Blog(){document.title='Insights | Zorva Ventures';
const [cat,setCat]=useState('All');const [q,setQ]=useState('');
const list=posts.filter(p=>(cat==='All'||p.tag===cat)&&(p.title+' '+p.text).toLowerCase().includes(q.toLowerCase()));
return <Section><Heading eyebrow="Blog">Insights on Trade, Sourcing &amp; Export</Heading>
<div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
<div>{list.length===0?<p className="text-mute">No articles match your search.</p>:<div className="grid gap-10 md:grid-cols-2">{list.map((p,i)=><Reveal key={p.slug} delay={(i%2)*.08}><article className="group flex h-full flex-col">
<Link to={'/blog/'+p.slug}><Photo src={p.img} label={p.title} className="aspect-video"/></Link>
<div className="mt-4"><Meta p={p}/></div>
<h3 className="mt-3 text-xl font-extrabold leading-snug text-navy"><Link to={'/blog/'+p.slug} className="hover:text-teal">{p.title}</Link></h3>
<p className="mt-2 text-mute">{p.text}</p>
<Link to={'/blog/'+p.slug} className="ul mt-4 inline-block self-start font-bold text-teal">Read More +</Link></article></Reveal>)}</div>}</div>
<aside className="space-y-6">
<Box title="Search"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" className="w-full rounded-full border border-navy/15 bg-white px-4 py-3 text-sm outline-none focus:border-teal"/></Box>
<Box title="Categories"><ul className="space-y-2 text-sm font-semibold">{['All',...cats].map(c=><li key={c}><button onClick={()=>setCat(c)} className={'transition hover:text-teal '+(cat===c?'text-teal':'text-navy')}>{c}{c!=='All'&&<span className="ml-2 text-mute">({posts.filter(p=>p.tag===c).length})</span>}</button></li>)}</ul></Box>
<Recent/><CallBack/></aside></div></Section>}
export function Post(){const p=posts.find(x=>x.slug===useParams().slug)||posts[0];document.title=p.title+' | Zorva Ventures';
return <Section><div className="grid gap-12 lg:grid-cols-[1fr_320px]"><article>
<Meta p={p} year/><h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy md:text-5xl">{p.title}</h1>
<Photo src={p.img} label={p.title} className="my-8 aspect-video"/>
<div className="max-w-3xl space-y-5 text-lg leading-relaxed text-mute">{p.body.map((t,i)=>t.startsWith('## ')?<h2 key={i} className="pt-4 text-2xl font-extrabold text-navy">{t.slice(3)}</h2>:<p key={i}>{t}</p>)}</div>
<div className="mt-10 flex flex-wrap items-center gap-6"><Btn to="/contact">Talk to Our Team</Btn><Link to="/blog" className="ul font-bold text-teal">← All articles</Link></div></article>
<aside className="space-y-6"><Recent skip={p.slug}/><CallBack/></aside></div></Section>}