import Section from "./Section";
import Tags from "./Tags";
import { skills } from "@/data/skills";
export default function Skills() {
  return (<Section id="skills" title="Technical skills"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {skills.map(({ name, icon: Icon, items }) => <div key={name} className="card"><h3 className="mb-4 flex items-center gap-2 font-semibold"><Icon size={20} className="text-acc" />{name}</h3><Tags items={items} /></div>)}
  </div></Section>);
}
