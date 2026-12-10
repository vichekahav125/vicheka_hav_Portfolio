"use client";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Download } from "lucide-react";
import { profile } from "@/data/profile";
const links = ["Home", "About", "Education", "Experience", "Skills", "Activities", "Projects", "Contact"];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  useEffect(() => { try { if (localStorage.getItem("theme") === "light") setDark(false); } catch {} }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const toggle = () => { try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {} setDark(!dark); };
  const items = links.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-mute hover:text-acc">{l}</a>);
  return (<header className="sticky top-0 z-20 border-b border-ink/10 bg-bg/90 backdrop-blur">
    <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
      <a href="#home" className="text-2xl font-extrabold text-acc">VH.</a>
      <div className="hidden gap-5 lg:flex">{items}</div>
      <div className="flex items-center gap-2">
        <button onClick={toggle} aria-label="Toggle dark or light mode" className="p-2">{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
        <a href={profile.cv} download className="primary !px-4 !py-2 text-sm"><Download size={16} />CV</a>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-2 lg:hidden">{open ? <X /> : <Menu />}</button>
      </div>
    </nav>
    {open && <div className="flex flex-col gap-4 px-5 pb-5 lg:hidden">{items}</div>}
  </header>);
}
