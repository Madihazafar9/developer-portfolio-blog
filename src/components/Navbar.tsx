import Link from 'next/link'


export default function Navbar() {
return (
<nav className="flex justify-between items-center px-6 py-4 border-b border-slate-800">
<span className="font-bold">DevPortfolio</span>
<div className="flex gap-6 text-slate-300">
<Link href="/">Home</Link>
<Link href="/about">About</Link>
<Link href="/projects">Projects</Link>
<Link href="/blog">Blog</Link>
<Link href="/contact">Contact</Link>
</div>
</nav>
)
}