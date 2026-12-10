export default function Tags({ items }: { items: string[] }) {
  return (<ul className="flex flex-wrap gap-2">{items.map(i => <li key={i} className="rounded-lg bg-acc/10 px-3 py-1 text-sm">{i}</li>)}</ul>);
}
