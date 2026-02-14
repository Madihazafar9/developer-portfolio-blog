export default function Home() {
return (
<section className="py-24 text-center">
<h1 className="text-5xl font-bold bg-linear-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
Hi, I’m a Web Developer
</h1>
<p className="mt-6 text-slate-400 max-w-xl mx-auto">
I build scalable, modern web applications using Next.js, Tailwind CSS & AI tools.
</p>
<div className="mt-8 flex justify-center gap-4">
<a href="/projects" className="px-6 py-3 bg-indigo-600 rounded-lg">View Projects</a>
<a href="/resume.pdf" className="px-6 py-3 border border-slate-700 rounded-lg">Download Resume</a>
</div>
</section>
)
}