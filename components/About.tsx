import Section from "./Section";
import { soft, languages, interests } from "@/data/skills";
import Tags from "./Tags";
export default function About() {
  return (<Section id="about" title="About me">
    <div className="max-w-2xl space-y-4 text-lg text-mute">
      <p>My name is Vicheka Hav, born on 02 April 2007 in Siem Reap Province, Cambodia.</p>
      <p>I am a motivated PNC Web Programming student with experience in Flutter development, software testing, and project coordination. I am hardworking, responsible, and eager to learn new technologies and improve my skills.</p>
    </div>
    <div className="mt-10 grid gap-8 md:grid-cols-3">
      {([["Soft skills", soft], ["Languages", languages], ["Interests", interests]] as const).map(([t, l]) => <div key={t}><h3 className="mb-3 font-semibold">{t}</h3><Tags items={[...l]} /></div>)}
    </div>
  </Section>);
}
