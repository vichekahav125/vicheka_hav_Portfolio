import { BriefcaseBusiness, Building2, CalendarDays, CreditCard, Leaf, MapPin, ShieldCheck, Sun, Trophy } from "lucide-react";
import Image from "next/image";
import Section from "./Section";
import Tags from "./Tags";

const softSkills = ["Teamwork", "Discipline", "Communication", "Collaboration", "Adaptability", "Fair play"];

function ActivityImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg">
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-center transition duration-500 group-hover:scale-[1.03]" />
    </div>
  );
}

export default function Activities() {
  return (
    <Section id="activities" title="Beyond the classroom">
      <div className="mb-8 grid gap-5 rounded-2xl border border-ink/10 bg-card p-6 sm:p-7 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-acc">Soft skills</p>
          <h3 className="text-xl font-bold">How I work with others</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-mute">Team activities help me bring collaboration, discipline, and respect to group projects and daily work.</p>
        </div>
        <Tags items={softSkills} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <article className="card group flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <Trophy size={14} /> Student activity
              </span>
              <span className="text-xl" aria-hidden="true">🏆⚽🏐</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">National University &amp; Technical Secondary School Games 2026</h3>
            <p className="mt-2 text-sm font-medium text-mute">Passerelles Numériques Cambodia (PNC)</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-acc" /> June 6–13, 2026</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-acc" /> Cambodia</span>
            </div>
          </div>
          <ActivityImage src="/pnc-games-2026.jpg" alt="PNC women's football team at the National University and Technical Secondary School Games 2026" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">Organized under the theme “Sport for Education,” the national games brought together 43 institutions. PNC sent 60 student-athletes, including 30 women, to compete in four sports.</p>
            <div className="mt-4"><Tags items={["Teamwork", "Discipline", "Solidarity", "Fair play"]} /></div>
          </div>
        </article>

        <article className="card group flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <Leaf size={14} /> Reflection &amp; sustainability
              </span>
              <span className="text-xl" aria-hidden="true">✨🌿</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">PNC Student Reflection Day at Kirirom</h3>
            <p className="mt-2 text-sm font-medium text-mute">Awareness Raising Day · PNC2026 second-year students and staff</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-acc" /> Kirirom, Cambodia</span>
              <span className="text-acc">Before internship</span>
            </div>
          </div>
          <ActivityImage src="/kirirom.jpg" alt="PNC students and staff taking part in a reflection and climate awareness activity at Kirirom" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">Students visited Thansuor Kirirom Resort to learn about nature and sustainable tourism, then joined a Climate Fresk workshop exploring the causes and impacts of climate change.</p>
            <p className="mt-3 text-sm leading-6 text-mute">They also reflected on PNC life, internship and interview preparation, and future career goals.</p>
            <div className="mt-4"><Tags items={["Climate awareness", "Sustainability", "Career readiness"]} /></div>
          </div>
        </article>

        <article className="card group flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <ShieldCheck size={14} /> Technical training
              </span>
              <span className="text-xl" aria-hidden="true">🛡️</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">DevSecOps Engineer Training</h3>
            <p className="mt-2 text-sm font-medium text-mute">Passerelles Numériques Cambodia (PNC)</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-acc" /> January 20</span>
            </div>
          </div>
          <ActivityImage src="/ask.jpg" alt="PNC students attending a DevSecOps Engineer training session" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">Learned how to integrate security into software development and build secure, reliable systems, with practical ways to identify and prevent risks early.</p>
            <p className="mt-3 text-sm leading-6 text-mute">PNC alumna Chea Dalin, a Junior DevSecOps Engineer from the Class of 2022, shared her experience and career advice.</p>
            <div className="mt-4"><Tags items={["Secure development", "Risk prevention", "Career exploration"]} /></div>
          </div>
        </article>

        <article className="card group flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <Building2 size={14} /> Company visit
              </span>
              <span className="text-xl" aria-hidden="true">📚💻🏧</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">First Cambodia Company Visit</h3>
            <p className="mt-2 text-sm font-medium text-mute">First Cambodia · IT solutions</p>
          </div>
          <ActivityImage src="/ask1.jpg" alt="PNC students visiting First Cambodia to learn about IT in financial services" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">PNC students explored how technology supports financial services, including the management and support of ATM systems.</p>
            <p className="mt-3 text-sm leading-6 text-mute">The visit connected classroom learning with practice and showed how IT helps keep financial services secure, efficient, and digital.</p>
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-mute"><CreditCard size={15} className="text-acc" /> Financial technology · ATM systems</div>
            <div className="mt-4"><Tags items={["Industry learning", "Financial IT", "Career exploration"]} /></div>
          </div>
        </article>

        <article className="card group flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <Sun size={14} /> Regional workshop
              </span>
              <span className="text-xl" aria-hidden="true">☀️🌱</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">Regional Workshop Week</h3>
            <p className="mt-2 text-sm font-medium text-mute">PN teams from Cambodia, Vietnam, the Philippines, and Global</p>
          </div>
          <ActivityImage src="/31.jpg" alt="Passerelles Numériques participants working together during a Climate Fresk activity" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">Teams took part in discussions and special workshops on gender equality and Climate Fresk, learning about environmental impacts and climate change.</p>
            <p className="mt-3 text-sm leading-6 text-mute">The sessions encouraged participants to help build a fairer, more sustainable future.</p>
            <div className="mt-4"><Tags items={["Gender equality", "Climate awareness", "Sustainability"]} /></div>
          </div>
        </article>

        <article className="card group order-first flex flex-col overflow-hidden !p-0">
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-acc/30 bg-acc/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-acc">
                <BriefcaseBusiness size={14} /> Internship
              </span>
              <span className="text-xl" aria-hidden="true">💼</span>
            </div>
            <h3 className="text-xl font-extrabold leading-snug">Codingate Technology Co., Ltd.</h3>
            <p className="mt-2 text-sm font-medium text-mute">Flutter Mobile Developer Intern → Project Coordinator</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-mute">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-acc" /> August–December 2026</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-acc" /> Phnom Penh, Cambodia</span>
            </div>
          </div>
          <ActivityImage src="/intern.jpg" alt="PNC students gathered outside during an internship-related activity" />
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-sm leading-6 text-mute">Gained practical experience in Flutter development, manual QA, and project coordination. Supported client communication, task tracking, project documentation, and collaboration between clients and development teams.</p>
            <div className="mt-4"><Tags items={["Flutter", "Manual QA", "Coordination", "Client communication", "Jira", "GitHub"]} /></div>
          </div>
        </article>
      </div>
    </Section>
  );
}
