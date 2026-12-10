import Section from "./Section";
import Tags from "./Tags";

const responsibilities = [
  "Developed mobile application features with Flutter and Dart.",
  "Performed manual software testing and reported bugs.",
  "Prepared test cases and followed up on bug fixes.",
  "Coordinated tasks and monitored project progress.",
  "Communicated with clients to gather requirements and feedback.",
  "Prepared project documentation, reports, and handover documents.",
  "Participated in team meetings, project demos, and client discussions.",
  "Collaborated with developers, QA testers, and project teams.",
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <article className="card overflow-hidden !p-0">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold">Flutter Mobile Developer Intern <span className="text-acc">→</span> Project Coordinator</h3>
              <p className="mt-1 text-mute">
                <a className="font-semibold hover:text-acc" href="https://www.linkedin.com/company/3763554/" target="_blank" rel="noreferrer">Codingate Technology Co., Ltd.</a>
              </p>
            </div>
            <p className="shrink-0 text-sm font-medium text-acc">August 2026 – December 2026 · Phnom Penh, Cambodia</p>
          </div>

          <p className="mb-6 max-w-4xl leading-7 text-mute">
            During my internship, I gained practical experience in software development, quality assurance, and project coordination. I began as a Flutter Mobile Developer Intern and later transitioned to Project Coordinator, supporting project management and communication between clients and development teams.
          </p>

          <h4 className="mb-3 font-semibold">Responsibilities &amp; achievements</h4>
          <ul className="mb-7 grid gap-x-8 gap-y-2 pl-5 text-sm leading-6 text-mute sm:grid-cols-2">
            {responsibilities.map((item) => <li key={item} className="list-disc">{item}</li>)}
          </ul>

          <h4 className="mb-3 font-semibold">Skills gained</h4>
          <Tags items={["Flutter", "Dart", "Manual testing", "Bug reporting", "Troubleshooting", "Project coordination", "Client communication", "Teamwork", "Problem-solving", "Task management", "Jira", "GitHub"]} />
        </div>
      </article>
    </Section>
  );
}
