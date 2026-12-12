import { Tv, Smartphone, Globe, Shield, Zap, Headphones } from "lucide-react";
import Link from "next/link";

export const metadata = {
	title: "Streaming Service Features | iptvprimego",
	description:
		"Explore iptvprimego streaming features, supported devices, and customer support. Channel availability varies by region.",
	alternates: { canonical: "/services" },
};

type Service = {
	title: string;
	desc: string;
	icon: React.ComponentType<{ className?: string }>;
	accent: string;
};

const services: Service[] = [
	{ title: "Premium TV Channels", desc: "Over 25,000 international channels in HD/4K quality, including sports, news, entertainment and more.", icon: Tv, accent: "from-emerald-400 to-emerald-600" },
	{ title: "Multi-Device", desc: "Watch on Smart TV, Android, iOS, PC, Mac, and all your favorite devices simultaneously.", icon: Smartphone, accent: "from-cyan-400 to-sky-600" },
	{ title: "Global Content", desc: "Access to channels and content from around the world, movies and series in all languages.", icon: Globe, accent: "from-fuchsia-400 to-purple-600" },
	{ title: "Guaranteed Security", desc: "Built‑in protection, encrypted connections and anonymous account management.", icon: Shield, accent: "from-orange-400 to-rose-500" },
	{ title: "Optimal Performance", desc: "High‑speed servers, smooth streaming without buffering, fast zapping and 99.9% uptime.", icon: Zap, accent: "from-amber-400 to-yellow-500" },
	{ title: "24/7 Support", desc: "Technical assistance available 24/7 with quick resolution of your issues.", icon: Headphones, accent: "from-violet-400 to-indigo-600" },
];

export default function ServicesPage() {
	return (
		<div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
			<h1 className="text-center text-3xl md:text-4xl font-bold text-white">
				Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Services</span>
			</h1>
			<p className="mt-3 text-center text-white/70 max-w-2xl mx-auto">
				Discover why iptvprimego is the number 1 choice for your streaming needs
			</p>
			<p className="mt-4 text-center">
				<Link href="/availability" className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">
					Check current country availability
				</Link>
			</p>
			<div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
				{services.map((s) => {
					const Icon = s.icon;
					return (
						<div
							key={s.title}
							className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 hover:ring-emerald-400/50 hover:shadow-[0_0_0_1px_rgba(16,185,129,0.35)] transition-all duration-200 hover:-translate-y-0.5"
						>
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
		</div>
	);
}


