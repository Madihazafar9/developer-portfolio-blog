import CaseStudyCard from '@/components/CaseStudyCard'


export default function CaseStudies() {
return (
<section>
<h2 className="text-3xl font-semibold mb-8">Case Studies</h2>
<div className="grid md:grid-cols-2 gap-6">
<CaseStudyCard title="AI Content Automation" />
<CaseStudyCard title="Performance Optimization" />
</div>
</section>
)
}