// import {useState} from 'react';import {Section,Heading} from '../components/ui.jsx';import {company} from '../data/content.js';
// const F=({l,...p})=><label className="block text-sm font-semibold text-navy">{l}<input {...p} className="mt-1 w-full rounded-xl border border-navy/20 px-4 py-3 font-normal"/></label>;
// export default function Contact(){document.title='Contact Us | Zorva Ventures';const [n,setN]=useState(false);return <Section><Heading eyebrow="Contact Us">Start a Conversation</Heading>
// <div className="mt-12 grid gap-12 md:grid-cols-2"><div className="space-y-3 text-mute"><p>{company.address}</p><p>{company.email}</p><p>{company.phone}</p><div className="grid h-64 place-items-center rounded-3xl bg-ivory">[Google Maps embed placeholder]</div></div>
// <form onSubmit={e=>{e.preventDefault();setN(true)}} className="space-y-4"><F l="Name" required/><F l="Email" type="email" required/><F l="Phone" type="tel"/><F l="Company"/>
// <label className="block text-sm font-semibold text-navy">Enquiry type<select className="mt-1 w-full rounded-xl border border-navy/20 px-4 py-3 font-normal"><option>Buying</option><option>Supplying</option><option>Partnership</option></select></label>
// <label className="block text-sm font-semibold text-navy">Message<textarea rows="4" className="mt-1 w-full rounded-xl border border-navy/20 px-4 py-3 font-normal"/></label>
// <button className="rounded-full bg-navy px-8 py-3 font-semibold text-white hover:bg-teal">Submit</button>
// {n&&<p role="status" className="text-sm text-mute">Demo form only — no backend is connected, so nothing was sent.</p>}</form></div></Section>}
import {useState} from 'react';
import {MapPin,Mail,Phone} from 'lucide-react';
import {Section,Heading,Reveal} from '../components/ui.jsx';
import {company,offices} from '../data/content.js';
const field='mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 font-normal outline-none transition focus:border-gold';
const F=({l,...p})=><label className="block text-sm font-semibold text-navy">{l}<input {...p} className={field}/></label>;
const Info=({icon:I,title,children})=><li className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-teal"><I size={22}/></span><div><h3 className="font-bold text-navy">{title}</h3><div className="mt-1 text-mute">{children}</div></div></li>;
export default function Contact(){document.title='Contact Us | Zorva Ventures';const [n,setN]=useState(false);
return <>
<Section><Heading eyebrow="Contact Us">Let&rsquo;s Build Your Global Trade Together</Heading>
<Reveal delay={.1}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">Ready to start a conversation? Tell us what you want to buy, sell or explore, and a member of our team will get back to you shortly.</p></Reveal>
<div className="mt-12 grid gap-12 lg:grid-cols-2">
<Reveal><div className="h-full rounded-3xl bg-ivory p-8 md:p-10"><h2 className="text-2xl font-extrabold text-navy">Get a Free Business Consultation Today</h2>
<ul className="mt-8 space-y-6"><Info icon={MapPin} title="Office Address"><p>{company.address}</p></Info><Info icon={Mail} title="Email Address"><p>{company.email}</p></Info><Info icon={Phone} title="Phone Number"><p>{company.phone}</p></Info></ul></div></Reveal>
<Reveal delay={.1}><form onSubmit={e=>{e.preventDefault();setN(true)}} className="space-y-4 rounded-3xl border border-navy/10 p-8 md:p-10"><h2 className="text-2xl font-extrabold text-navy">Send Us Your Requirement</h2>
<div className="grid gap-4 sm:grid-cols-2"><F l="Name" name="name" required autoComplete="name"/><F l="Email" name="email" type="email" required autoComplete="email"/><F l="Phone" name="phone" type="tel" autoComplete="tel"/><F l="Company" name="company" autoComplete="organization"/></div>
<label className="block text-sm font-semibold text-navy">Enquiry type<select name="type" className={field}><option>Buying</option><option>Supplying</option><option>Partnership</option><option>Other</option></select></label>
<label className="block text-sm font-semibold text-navy">Message<textarea name="message" rows="5" placeholder="Products, quantities, destination market, timelines" className={field}/></label>
<button className="rounded-full bg-navy px-8 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal">Submit</button>
{n&&<p role="status" className="text-sm text-mute">Demo form only: no backend is connected, so nothing was sent.</p>}</form></Reveal></div></Section>
<Section tint><Heading eyebrow="Our Offices">Find Us</Heading>
<div className={'mt-12 grid gap-8 '+(offices.length>1?'md:grid-cols-2':'')}>{offices.map(o=><Reveal key={o.city}><div className="overflow-hidden rounded-3xl bg-white shadow-sm">
{o.map?<iframe title={o.city+' office map'} src={o.map} loading="lazy" className="h-64 w-full border-0"/>:<div className="grid h-64 place-items-center bg-gradient-to-br from-navy/10 to-teal/20 text-sm text-mute">[Google Maps embed: add the map link in content.js]</div>}
<div className="p-6"><h3 className="text-xl font-extrabold text-navy">{o.city} Office</h3><ul className="mt-3 space-y-1 text-mute"><li>{o.address}</li><li>{o.email}</li><li>{o.phone}</li></ul></div></div></Reveal>)}</div></Section></>}