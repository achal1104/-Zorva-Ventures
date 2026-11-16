import {Section,Heading,Photo,Btn,Reveal} from '../components/ui.jsx';
import {products,productsHero,whyUs,qualityStack,productNotes} from '../data/content.js';
export default function Products(){document.title='Products | Zorva Ventures';return <>
<Section>
<div className="grid items-center gap-12 md:grid-cols-2">
<div><Heading eyebrow="Products">Our Product Catalogue</Heading>
<Reveal delay={.1}><p className="mt-6 text-lg leading-relaxed text-mute">Zorva Ventures sources quality products from a network of verified Indian producers. Whether you are an importer, distributor or wholesaler, we focus on reliable quality, consistent supply and paperwork that holds up, so you can grow with confidence.</p>
<div className="mt-8 flex flex-wrap gap-3"><Btn to="/contact">Share Your Requirement</Btn></div></Reveal></div>
<Photo src={productsHero} label="Zorva Ventures product range" className="aspect-[16/10]"/></div>
<nav className="mt-12 flex flex-wrap gap-2" aria-label="Categories">{products.map(p=><a key={p.id} href={'#'+p.id} className="rounded-full border border-navy/20 px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white">{p.title}</a>)}</nav>
</Section>
{products.map((p,i)=><section key={p.id} id={p.id} className={'scroll-mt-24 px-6 py-16 '+(i%2?'bg-ivory':'')}><div className={'mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 '+(i%2?'md:[&>*:first-child]:order-2':'')}>
<Photo src={p.img} label={p.title} className="aspect-[4/3]"/>
<Reveal><h2 className="text-3xl font-extrabold text-navy">{p.title}</h2>
<div className="mt-4 flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal">{t}</span>)}</div>
<p className="mt-4 text-mute">{p.detail}</p>
<ul className="mt-4 list-disc pl-5 text-mute">{p.highlights.map(h=><li key={h}>{h}</li>)}</ul>
<div className="mt-6"><Btn to="/contact">Enquire Now</Btn></div></Reveal></div></section>)}
<Section>
<Heading eyebrow="Why Zorva">Why Buyers Choose Zorva Ventures</Heading>
<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{whyUs.map(([t,d],i)=><Reveal key={t} delay={i*.06}><div className="h-full rounded-3xl bg-ivory p-6"><p className="text-sm font-bold text-gold">0{i+1}</p><h3 className="mt-2 font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div></Reveal>)}</div>
</Section>
<Section tint>
<Heading eyebrow="Assurance">Quality &amp; Compliance Stack</Heading>
<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">{qualityStack.map(([t,d],i)=><Reveal key={t} delay={i*.06}><div className="h-full rounded-3xl bg-white p-6 shadow-sm"><h3 className="font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div></Reveal>)}</div>
<Reveal delay={.1}><div className="mt-12 rounded-3xl border border-navy/10 bg-white p-8"><h3 className="text-xl font-extrabold text-navy">Helpful Notes</h3><ul className="mt-4 list-disc space-y-2 pl-5 text-mute">{productNotes.map(n=><li key={n}>{n}</li>)}</ul>
<div className="mt-6"><Btn to="/contact">Talk to Our Team</Btn></div></div></Reveal>
</Section></>}
