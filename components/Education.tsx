import Section from "./Section";
export default function Education() {
  return (<Section id="education" title="Education"><div className="grid gap-4 md:grid-cols-2">
    <div className="card"><h3 className="text-lg font-semibold">Passerelles Numériques Cambodia (PNC)</h3><p className="mt-2 text-mute">Associate Degree in Web Programming</p><p className="text-acc">2025–2026</p></div>
    <div className="card"><h3 className="text-lg font-semibold">Varin High School</h3><p className="mt-2 text-acc">2022–2024</p></div>
  </div></Section>);
}
