import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";

const socials = [
  { name: "GitHub", href: profile.github, icon: Github },
  { name: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { name: "Telegram", href: profile.telegram, icon: Send },
  { name: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-10 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-9 flex flex-col gap-6 rounded-3xl border border-acc/20 bg-gradient-to-br from-acc/10 via-card to-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-acc">Let’s connect</p>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Have an idea or opportunity?</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-mute">I’m always happy to talk about software, teamwork, and new opportunities.</p>
          </div>
          <a href="#contact" className="primary w-fit shrink-0">Get in touch <ArrowUpRight size={17} /></a>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-b border-ink/10 pb-7 sm:flex-row">
          <a href="#home" className="flex items-center gap-3 text-center sm:text-left">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-acc/10 font-extrabold text-acc">VH</span>
            <span>
              <span className="block font-bold text-ink">{profile.name}</span>
              <span className="block text-sm text-mute">Junior Software Developer</span>
            </span>
          </a>

          <nav aria-label="Social links" className="flex flex-wrap justify-center gap-2">
            {socials.map(({ name, href, icon: Icon }) => (
              <a key={name} href={href} target={name === "Email" ? undefined : "_blank"} rel={name === "Email" ? undefined : "noreferrer"} aria-label={name} title={name} className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 text-mute transition hover:border-acc/40 hover:bg-acc/10 hover:text-acc">
                <Icon size={18} />
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-xs text-mute sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-1.5 transition hover:text-acc">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}
