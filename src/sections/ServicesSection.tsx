import { Tv, Smartphone, Globe, Shield, Zap, Headphones } from "lucide-react";

type Service = {
	title: string;
	desc: string;
	icon: React.ComponentType<{ className?: string }>;
	accent: string;
};

const services: Service[] = [
	{ title: "Premium Live Channels", desc: "Access over 25,000 international channels in HD and 4K quality, including sports, news, entertainment, documentaries, and much more.", icon: Tv, accent: "from-emerald-400 to-emerald-600" },
	{ title: "Multi-Device Compatibility", desc: "Watch seamlessly on Smart TV, Android, iOS, Windows, Mac, and all your favorite devices — all at the same time.", icon: Smartphone, accent: "from-cyan-400 to-sky-600" },
	{ title: "Worldwide Content Library", desc: "Enjoy access to live channels, movies, and series from around the world in multiple languages.", icon: Globe, accent: "from-fuchsia-400 to-purple-600" },
	{ title: "Enhanced Security", desc: "Secure encrypted connections, built-in protection, and safe account management for complete peace of mind.", icon: Shield, accent: "from-orange-400 to-rose-500" },
	{ title: "High Performance Streaming", desc: "Powered by high-speed servers for smooth playback, ultra-fast channel switching, minimal buffering, and 99.9% service reliability.", icon: Zap, accent: "from-amber-400 to-yellow-500" },
	{ title: "24/7 Customer Support", desc: "Our expert support team is available around the clock to quickly resolve any technical or account-related issues.", icon: Headphones, accent: "from-violet-400 to-indigo-600" },
];

export default function ServicesSection() {
	return (
		<section id="services" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
			<h2 className="text-center text-3xl md:text-4xl font-bold text-white">
				<span>Our </span><span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Services</span>
			</h2>
			<p className="mt-3 text-center text-white/70 max-w-2xl mx-auto">
			Discover why iptvprimego is the top choice for your premium streaming experience.</p>
			<div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
				{services.map((s) => {
					const Icon = s.icon;
					return (
						<div key={s.title} className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 hover:ring-emerald-400/50 hover:shadow-[0_0_0_1px_rgba(16,185,129,0.35)] transition-all duration-200 hover:-translate-y-0.5">
							<div className="flex items-start gap-4">
								<div className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br ${s.accent} flex items-center justify-center ring-1 ring-white/10`}>
									<Icon className="h-5 w-5 text-white" />
								</div>
								<div>
									<h3 className="text-white font-semibold">{s.title}</h3>
									<p className="mt-2 text-sm text-white/70 leading-6">{s.desc}</p>
								</div>
							</div>
						</div>
					);
				})}
			</div>

			{/* Compatibility banner */}
			<div className="mt-12 rounded-3xl bg-white/5 ring-1 ring-[#00E58F]/25 p-8 md:p-10">
				<h3 className="text-center text-2xl md:text-3xl font-semibold text-white">
					<span>Compatible with </span><span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">All Your Devices</span>
				</h3>
				<p className="mt-3 text-center text-white/80">Smart TV, Android, iOS, Windows, Mac, Linux, Fire Stick, and much more!</p>
				<div className="mt-6 flex flex-wrap justify-center gap-3">
					{[
						{ label: "Smart TV", color: "text-[#00E58F]" },
						{ label: "Android", color: "text-[#00E58F]" },
						{ label: "iOS", color: "text-[#00C2FF]" },
						{ label: "Windows", color: "text-[#00C2FF]" },
						{ label: "Mac", color: "text-[#00C2FF]" },
						{ label: "Fire Stick", color: "text-[#A050FF]" },
						{ label: "Roku", color: "text-[#A050FF]" },
						{ label: "Mag Boxes", color: "text-[#A050FF]" },
					].map((d) => (
						<span key={d.label} className={`inline-flex items-center rounded-full bg-white/10 ring-1 ring-white/15 px-4 py-2 text-sm hover:bg-white/15 transition-colors ${d.color}`}>
							{d.label}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}


