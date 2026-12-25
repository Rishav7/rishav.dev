import ThemeToggle from './components/ThemeToggle';
import NodeGraph from './components/NodeGraph';
import {Button,Section,Tags} from './components/ui';
import {profile as p,metrics,experience,projects,skills} from './data/profile';
const nav=['experience','projects','stack','contact'];
export default function App(){return <div className="mx-auto max-w-7xl border-x border-rule">
<a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
<header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-paper px-5 py-3 font-mono text-xs"><a href="#main">{p.name.toUpperCase()}</a><nav className="flex gap-4 md:gap-8">{nav.map(n=><a key={n} href={'#'+n} className="capitalize hover:text-signal">{n}</a>)}</nav><ThemeToggle/></header>
<main id="main" className="scroll-mt-16">
 <div className="grid border-b border-rule lg:grid-cols-[1.2fr_1fr]">
  <div className="px-5 py-16 md:px-10"><p className="font-mono text-xs text-signal">{p.role}, {p.place}</p>
   <h1 className="mt-4 text-5xl font-bold leading-none tracking-tighter md:text-7xl">{p.headline}</h1><p className="mt-6 max-w-lg text-muted">{p.summary}</p>
   <div className="mt-8 flex flex-wrap gap-3"><Button primary href="#projects">VIEW PROJECTS</Button><Button href={p.resume} download>DOWNLOAD RESUME</Button></div></div>
  <NodeGraph/>
 </div>
 <dl className="grid border-b border-rule md:grid-cols-3">{metrics.map(m=><div key={m.label} className="flex flex-col-reverse px-5 py-8 md:px-10"><dt className="text-muted">{m.label}</dt><dd className="text-6xl font-bold tabular-nums text-signal">{m.value}</dd></div>)}</dl>
 <Section id="experience" title="Experience">{experience.map((j,i)=><details key={j.role} open={i===0} className="border-t border-rule py-5"><summary className="cursor-pointer"><span className="text-xl font-bold">{j.role}</span> <span className="text-muted">{j.company}</span><span className="block font-mono text-xs text-muted">{j.dates}</span></summary><ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5">{j.points.map(x=><li key={x}>{x}</li>)}</ul></details>)}</Section>
 <Section id="projects" title="Projects"><div className="grid gap-px bg-rule lg:grid-cols-3">{projects.map(x=><article key={x.name} className="flex flex-col gap-4 bg-paper p-5"><h3 className="text-2xl font-bold">{x.name}</h3>
  {([['Problem',x.problem],['Architecture',x.architecture]] as const).map(([k,v])=><div key={k}><h4 className="font-mono text-xs text-signal">{k}</h4><p className="text-muted">{v}</p></div>)}<Tags items={x.stack}/>
  {x.link?<a className="mt-auto font-mono text-xs underline" href={x.link} target="_blank" rel="noreferrer">GitHub profile</a>:<p className="mt-auto font-mono text-xs text-muted">Employer work, no public repo</p>}</article>)}</div></Section>
 <Section id="stack" title="Technical stack">{skills.map(s=><div key={s.group} className="grid gap-3 border-t border-rule py-5 md:grid-cols-[14rem_1fr]"><h3 className="font-mono text-sm">{s.group}</h3><Tags items={s.items}/></div>)}</Section>
 <Section id="contact" title="Let’s build something resilient.">
  <div className="flex flex-wrap gap-3"><Button primary href={'mailto:'+p.email}>{p.email}</Button><Button href={'tel:'+p.phone.replace(/ /g,'')}>{p.phone}</Button><Button href={p.linkedin}>LINKEDIN</Button><Button href={p.github}>GITHUB</Button><Button href={p.resume} download>RESUME PDF</Button></div>
  <p className="mt-10 text-sm text-muted">{p.education}<br/>{p.certifications.join(' · ')}</p></Section>
</main></div>}
