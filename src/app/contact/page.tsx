export default function Contact() {
return (
<section className="max-w-xl">
<h2 className="text-3xl font-semibold">Contact</h2>
<form className="mt-6 space-y-4">
<input className="w-full p-3 bg-slate-900 rounded" placeholder="Name" />
<input className="w-full p-3 bg-slate-900 rounded" placeholder="Email" />
<textarea className="w-full p-3 bg-slate-900 rounded" placeholder="Message" />
<button className="w-full bg-indigo-600 py-3 rounded">Send Message</button>
</form>
</section>
)
}