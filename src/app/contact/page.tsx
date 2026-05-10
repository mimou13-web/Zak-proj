import { Mail } from "lucide-react";

export const metadata = {
	title: "Contact Us | iptvprimego",
};

export default function ContactPage() {
	return (
		<div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
			<h1 className="text-3xl md:text-4xl font-bold text-white text-center">Contact Us</h1>
			<p className="mt-3 text-center text-white/70 max-w-2xl mx-auto">
				Have questions? Send us a message and we will get back to you.
			</p>
			<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
				<form className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 space-y-4">
					<div>
						<label className="block text-sm text-white/80">Name</label>
						<input className="mt-1 w-full rounded-md bg-white/10 text-white placeholder-white/50 px-3 py-2 outline-none ring-1 ring-white/15 focus:ring-white/30" placeholder="Your name" />
					</div>
					<div>
						<label className="block text-sm text_white/80">Email</label>
						<input type="email" className="mt-1 w-full rounded-md bg-white/10 text-white placeholder-white/50 px-3 py-2 outline-none ring-1 ring-white/15 focus:ring-white/30" placeholder="you@example.com" />
					</div>
					<div>
						<label className="block text-sm text-white/80">Message</label>
						<textarea rows={5} className="mt-1 w-full rounded-md bg-white/10 text-white placeholder-white/50 px-3 py-2 outline-none ring-1 ring-white/15 focus:ring-white/30" placeholder="How can we help?" />
					</div>
					<button className="inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-500 transition-colors">
						Send Message
					</button>
				</form>
				<div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6">
					<h2 className="text-white font-semibold">Contact information</h2>
					<ul className="mt-4 space-y-2 text-white/80 text-sm">
						<li className="flex items-center gap-2"><Mail className="h-4 w-4" /> contact@iptvprimego.com</li>
						<li className="flex items-center gap-2">💬 WhatsApp: +44 7830 742770</li>
					</ul>
				</div>
			</div>
		</div>
	);
}





