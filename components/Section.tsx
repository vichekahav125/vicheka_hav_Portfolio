export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (<section id={id} className="border-t border-ink/10 py-16 sm:py-20"><h2 className="mb-8 text-3xl font-extrabold">{title}</h2>{children}</section>);
}
