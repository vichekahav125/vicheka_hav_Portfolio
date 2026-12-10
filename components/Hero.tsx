"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
const roles = ["Junior Software Developer", "Flutter Developer", "QA Tester"];
export default function Hero() {
  const [s, setS] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const len = roles[s.i].length;
    const t = setTimeout(() => {
      if (!s.del && s.n === len) setS({ ...s, del: true });
      else if (s.del && s.n === 0) setS({ i: (s.i + 1) % roles.length, n: 0, del: false });
      else setS({ ...s, n: s.n + (s.del ? -1 : 1) });
    }, !s.del && s.n === len ? 1500 : s.del ? 35 : 70);
    return () => clearTimeout(t);
  }, [s]);
  return (<section id="home" className="grid items-center gap-10 py-14 md:grid-cols-[1.4fr_1fr] md:py-24">
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">Hi, I’m Vicheka Hav</h1>
      <p className="mt-4 h-8 text-xl font-semibold text-acc" aria-label={roles.join(", ")}>{roles[s.i].slice(0, s.n)}<span aria-hidden className="animate-pulse">|</span></p>
      <p className="mt-4 max-w-xl text-lg text-mute">I’m passionate about building applications, testing software quality, solving problems, and learning new technologies.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={profile.cv} download className="primary"><Download size={18} />Download CV</a>
        <a href="#contact" className="ghost"><Mail size={18} />Contact Me</a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="ghost !px-3"><Github size={20} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="ghost !px-3"><Linkedin size={20} /></a>
      </div>
    </motion.div>
    <div className="relative mx-auto w-64 md:w-full md:max-w-sm">
      <div aria-hidden="true" className="absolute -inset-3 rounded-full bg-gradient-to-br from-acc/60 via-acc/10 to-cyan-400/60 opacity-70 blur-xl" />
      <div className="relative aspect-square overflow-hidden rounded-full border-4 border-acc/60 bg-card p-1 shadow-xl shadow-acc/20 transition-transform duration-300 hover:scale-[1.02]">
        <img src="/profile.jpg" alt="Portrait of Vicheka Hav" className="h-full w-full rounded-full object-cover object-center" />
      </div>
    </div>
  </section>);
}
