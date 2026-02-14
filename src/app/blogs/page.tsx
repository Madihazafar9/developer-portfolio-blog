import BlogCard from '@/components/BlogCard'


export default function Blog() {
return (
<section>
<h2 className="text-3xl font-semibold mb-8">Tech Blogs</h2>
<div className="grid md:grid-cols-2 gap-6">
<BlogCard title="Next.js App Router Explained" />
<BlogCard title="Tailwind CSS Best Practices" />
</div>
</section>
)
}