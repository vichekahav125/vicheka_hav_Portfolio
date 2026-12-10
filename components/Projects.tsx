import Section from "./Section";
import Tags from "./Tags";
import { projects } from "@/data/projects";
const Link = ({ href, label }: { href: string; label: string }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="ghost text-sm">{label}</a>
  : <span className="text-sm text-mute">{label} coming soon</span>;
export default function Projects() {
  return (<Section id="projects" title="School Projects (2025–2026)"><div className="grid gap-5 md:grid-cols-2">
    {projects.map(p => <article key={p.title} className="card flex flex-col gap-4">
      <div><h3 className="text-xl font-semibold">{p.title}</h3><p className="text-mute">{p.role}</p><p className="text-sm text-acc">{p.date}</p></div>
      <ul className="list-disc space-y-1 pl-5 text-mute">{p.points.map(x => <li key={x}>{x}</li>)}</ul>
      <Tags items={p.tech} />
      <div className="mt-auto flex flex-wrap items-center gap-4"><Link href={p.demo} label="Live demo" /><Link href={p.repo} label="GitHub code" /></div>
    </article>)}
  </div></Section>);
}
