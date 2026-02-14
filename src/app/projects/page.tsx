import ProjectCard from '@/components/ProjectCard'


export default function Projects() {
return (
<section>
<h2 className="text-3xl font-semibold mb-8">Projects</h2>
<div className="grid md:grid-cols-3 gap-6">
<ProjectCard title="AI Blog Platform" desc="AI powered blogging system" />
<ProjectCard title="Portfolio Website" desc="Personal portfolio in Next.js" />
<ProjectCard title="Dashboard App" desc="Analytics dashboard" />
</div>
</section>
)
}