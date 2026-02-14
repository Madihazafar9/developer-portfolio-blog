export default function ProjectCard({ title, desc }: { title: string; desc: string }) {
return (
<div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
<h3 className="font-semibold text-lg">{title}</h3>
<p className="mt-2 text-slate-400">{desc}</p>
</div>
)
}