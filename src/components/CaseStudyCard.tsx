export default function CaseStudyCard({ title }: { title: string }) {
return (
<div className="bg-slate-900 p-6 rounded-lg border border-slate-800">
<h3 className="font-semibold">{title}</h3>
<p className="mt-2 text-slate-400">Problem → Solution → Result</p>
</div>
)
}