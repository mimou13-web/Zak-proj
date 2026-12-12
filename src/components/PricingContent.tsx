import PricingCard from "@/components/PricingCard";
import MovieGrid, { MovieItem } from "@/components/MovieGrid";
import SportsCircleSection from "@/components/SportsCircleSection";
import fs from "fs";
import path from "path";
import Link from "next/link";

const plans = [
	{
		title: "One Month",
		price: "12.99€",
		subtitle: "Perfect to get started",
		badge: "≈12.99€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-blue-400",
	},
	{
		title: "Three Months",
		price: "29.99€",
		subtitle: "Great value",
		badge: "≈9.99€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",

		],
		checkColor: "text-green-400",
	},
	{
		title: "Six Months",
		price: "45.99€",
		subtitle: "Most popular",
		badge: "≈7.67€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-purple-400",
	},
	{
		title: "One Year",
		price: "69.99€",
		subtitle: "Best value",
		badge: "≈5.83€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-orange-400",
	}
];


const newPlans = [
	{
		title: "Two Devices",
		price: "129.99€",
		subtitle: "Best value",
		badge: "≈10.83€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-gold-400",
	},

	{
		title: "Three Devices",
		price: "139.99€",
		subtitle: "Best value",
		badge: "≈11.66€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-green-400",
	},
	{
		title: "Four Devices",
		price: "189.99€",
		subtitle: "Great value",
		badge: "≈15.83€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-purple-400",
	},
	{
		title: "Five Devices",
		price: "229.99€",
		subtitle: "Most popular",
		badge: "≈19.16€/month",
		features: [
			"Access to 25,000+ premium live channels",
			"HD & 4K picture quality",
			"24/7 customer support",
			"Complete TV guide (EPG)",
			"Unlimited on-demand content",
			"Catch-up TV included",
			"Priority assistance",
			"Multi-language support",
		],
		checkColor: "text-blue-400",
	},


];



export default function PricingContent({ asSection = false }: { asSection?: boolean }) {
	const Heading = asSection ? "h2" : "h1";

	const getImagesFromPublic = (): MovieItem[] => {
		const imagesDir = path.join(process.cwd(), "public", "image");
		let files: string[] = [];
		try {
			files = fs.readdirSync(imagesDir);
		} catch {
			files = [];
		}
		const allowed = new Set([".png", ".jpg", ".jpeg", ".webp", ".jfif"]);
		return files
			.filter((f) => allowed.has(path.extname(f).toLowerCase()) && !/(optimized|replacement|tmp)/i.test(f))
			.map((file, index) => ({
				id: index + 1,
				title: path.parse(file).name.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim(),
				image: `/image/${file}`
			}));
	};
	return (
		<div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 ">
			{/* Background decorative elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
				<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl" />
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-2xl" />
			</div>

			{/* Enhanced Header */}
			<div className="text-center mb-16">
				<Heading className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300 mb-6">
					Pricing Plans
				</Heading>
				<p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
					Choose the plan that best matches your needs. All plans include our{" "}
					<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-semibold">
						satisfaction guarantee
					</span>
					.
				</p>
				<p className="mt-4 text-sm text-white/70">
					Need to check your location first?{" "}
					<Link
						href="/availability"
						className="font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
					>
						View supported countries
					</Link>
					.
				</p>
			</div>

			{/* Plans Standard */}
			<div className="mb-24">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
						Standard Plans
					</h2>
					<p className="text-white/70 text-lg">Perfect for getting started with our Web Player</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{plans.map((p, index) => (
						<div key={p.title} className="group">
							<div className="relative">
								{/* Glow effect */}
								<div className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl ${index === 1 ? 'bg-green-500/30' : 'bg-blue-500/20'
									}`} />
								<PricingCard
									title={p.title}
									price={p.price}
									period=""
									badge={p.badge}
									subtitle={p.subtitle}
									features={p.features}
									checkColor={p.checkColor}
								/>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Plans Premium */}
			<div className="relative mb-24">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 mb-4">
						Premium Plans
					</h2>
					<p className="text-white/70 text-lg">Advanced features for power users</p>
					<div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400/20 to-amber-500/20 border border-yellow-400/30">
						<span className="text-yellow-400 text-sm">✨</span>
						<span className="text-yellow-300 text-sm font-medium">Most Popular Choice</span>
					</div>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{newPlans.map((p, index) => (
						<div key={`new-${p.title}`} className="group">
							<div className="relative">
								{/* Enhanced glow effect for premium plans */}
								<div className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl ${index === 1 ? 'bg-emerald-500/40' : 'bg-cyan-500/30'
									}`} />
								<PricingCard
									title={p.title}
									price={p.price}
									period=""
									badge={p.badge}
									subtitle={p.subtitle}
									features={p.features}
									checkColor={p.checkColor}
								/>
							</div>
						</div>
					))}
				</div>
			</div>



			{/* Sports Circle Section */}
			<div className="mt-24">
				<SportsCircleSection />
			</div>

			{/* Movies & Entertainment Section */}
			<div className="mt-20">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
					{/* Left: MovieGrid dynamique */}
					<div className="lg:col-span-2 px-2 md:px-4">
						<MovieGrid items={getImagesFromPublic()} />
					</div>

					{/* Right: Article Content */}
					<div className="lg:col-span-1 space-y-6 lg:ml-8 xl:ml-16">
						<div>
							<h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4">
								Everything You Need to Enjoy Your Time
							</h3>
							<p className="text-lg text-emerald-400 font-medium mb-4">
								Enjoy watching movies, series, shows, anime, and much more — all in one place.
							</p>
						</div>

						<p className="text-gray-300 text-sm leading-relaxed">
							iptvprimego offers a vast and diverse entertainment library designed to suit every taste. From blockbuster films to trending series, captivating shows, and popular anime, you’ll always find something to watch. Access your favorite content anytime, anywhere, and enjoy a seamless viewing experience with endless entertainment at your fingertips.
						</p>

						<Link
							href="/#services"
							className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
						>
							Discover More
						</Link>
					</div>
				</div>
			</div>

			{/* Bottom CTA */}
			<div className="mt-20 text-center">
				<div className="inline-flex flex-col items-center gap-6 p-8 rounded-3xl bg-gradient-to-r from-white/5 to-white/10 border border-white/20 backdrop-blur-sm">
					<h3 className="text-2xl font-bold text-white">Still have questions?</h3>
					<p className="text-white/70 max-w-md">
						Our team is here to help you choose the perfect plan for your entertainment needs.
					</p>
					<div className="flex items-center gap-4">
						<a
							href="https://wa.me/14178975406?text=Hello! I have a question about pricing plans."
							target="_blank"
							rel="noopener noreferrer"
							className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
						>
							<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
							</svg>
							Contact Support
						</a>
						<Link
							href="/#faq"
							className="px-6 py-3 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20 flex items-center gap-2"
						>
							<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
							</svg>
							View FAQ
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
