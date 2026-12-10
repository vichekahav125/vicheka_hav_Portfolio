import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "./Section";
import { profile } from "@/data/profile";

const contacts = [
  { label: "Telegram", detail: "@VICHEKA_HAV", href: profile.telegram, icon: Send, external: true },
  { label: "Phone", detail: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "Email", detail: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", detail: "View my LinkedIn profile", href: profile.linkedin, icon: Linkedin, external: true },
];

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="mb-6 max-w-xl text-mute">Choose the channel that works best for you. I’d be happy to hear from you.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {contacts.map(({ label, detail, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="card group flex items-center gap-4"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-acc/10 text-acc transition group-hover:bg-acc group-hover:text-bg">
              <Icon size={22} />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">{label}</span>
              <span className="block break-all text-sm text-mute">{detail}</span>
            </span>
          </a>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2 text-sm text-mute"><MapPin size={17} className="mt-0.5 shrink-0 text-acc" />{profile.address}</p>
    </Section>
  );
}
