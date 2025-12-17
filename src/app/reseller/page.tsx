import Link from "next/link";
import { Star, Globe, CheckCircle2, LayoutDashboard, Settings, Shield } from "lucide-react";

export const metadata = {
	title: "Reseller Program | iptvprimego",
	description: "Join our reseller program and start your own IPTV business with our premium packages.",
};

const resellerPackages = [
	{
		title: "Starter Package",
		price: "450€",
		subtitle: "Starter Reseller Package – 450€/Year",
		badge: "Most Popular",
		features: [
			" 10 yearly IPTV accounts",
			"🎁 +4 FREE Accounts (14 total)",
			" Full HD streams",
			" Fully managed – no setup needed",
			" 24/7 Live Chat support",
			" Channels & VOD updates included",
			" Fast & stable, 99.9% uptime"
		],
		checkColor: "text-blue-400",
		buttonStyle: "secondary" as const
	},
	{
		title: "Growth Package",
		price: "900€",
		subtitle: "For Growth Reseller Package – 900€/Year",
		badge: "Best Value",
		features: [
			" 25 yearly IPTV accounts",
			"🎁 +8 FREE Accounts (33 total)",
			" Full HD streams",	
			" Fully managed – no setup needed",
			" 24/7 Live Chat support",
			" Channels & VOD updates included",
			" Fast & stable, 99.9% uptime"
		],
		checkColor: "text-green-400",
		buttonStyle: "primary" as const
	},
	{
		title: "Pro Package",
		price: "1600€",
		subtitle: "Pro Reseller Package – 1,600€/Year",
		badge: "Premium",
		features: [
			" 50 yearly IPTV accounts",
			"🎁 +15 FREE Accounts (65 total)",
			" Full HD streams",
			" Fully managed – no setup needed",
			" 24/7 Live Chat support",
			" Channels & VOD updates included",
			" Fast & stable, 99.9% uptime"
		
		],
		checkColor: "text-purple-400",
		buttonStyle: "secondary" as const
	}
];

export default function ResellerPage() {
	return (
		<div className="relative min-h-screen bg-black">
			{/* Background decorative elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
				<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl" />
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/15 to-teal-500/15 rounded-full blur-2xl" />
			</div>

			<div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16">
				{/* Header */}
				<div className="mb-16">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
						{/* Left: Headline and copy */}
						<div>
							<h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
								Start Your Own
								<span className="block">Business</span>
								<span className="block text-green-500">with Our Easy</span>
								<span className="block text-green-500">Reseller Program</span>
					</h1>
							<p className="mt-6 text-xl text-white/80 max-w-2xl">
								iptvprimego is designed for easy selling with high‑quality IPTV services. It&apos;s perfect for new and experienced resellers to start fast and grow.
							</p>
							<div className="mt-8">
								<a href="#packages" className="inline-block px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors">GET STARTED</a>
							</div>
						</div>

						{/* Right: Dashboard mock */}
						<div>
							<div className="rounded-3xl bg-gray-900/80 border border-white/10 p-6 md:p-8 shadow-2xl">
								<div className="rounded-2xl bg-emerald-600 text-white px-6 py-5 mb-6">
									<p className="text-2xl md:text-3xl font-extrabold">iptvprimego Control Panel</p>
									<p className="text-white/90">Reseller Dashboard</p>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div className="bg-gray-800/80 rounded-xl p-5 text-center">
										<p className="text-3xl font-extrabold text-emerald-400">1,247</p>
										<p className="text-white/70">Active Users</p>
									</div>
									<div className="bg-gray-800/80 rounded-xl p-5 text-center">
										<p className="text-3xl font-extrabold text-sky-400">$12,450</p>
										<p className="text-white/70">Monthly Revenue</p>
									</div>
									<div className="bg-gray-800/80 rounded-xl p-5 text-center">
										<p className="text-3xl font-extrabold text-yellow-400">98.9%</p>
										<p className="text-white/70">Uptime</p>
									</div>
									<div className="bg-gray-800/80 rounded-xl p-5 text-center">
										<p className="text-3xl font-extrabold text-fuchsia-400">24/7</p>
										<p className="text-white/70">Support</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Why Choose Iptvprimego Section */}
				<div className="mb-16">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
							⭐ Why Choose Iptvprimego ?
						</h2>
						<p className="text-white/70 text-lg max-w-2xl mx-auto">
							Discover what makes us the leading choice for IPTV services worldwide
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{/* 30,000+ Live TV Channels */}
						<div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
							<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">30,000+ Live TV Channels</h3>
							<p className="text-gray-600 text-sm">Stream content from around the world to increase your customer base</p>
						</div>

						{/* 100,000+ Movies & TV Shows */}
						<div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
							<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">100,000+ Movies & TV Shows</h3>
							<p className="text-gray-600 text-sm">Extensive on-demand library to satisfy every customer</p>
						</div>

						{/* Crystal Clear Streaming */}
						<div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
							<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">Crystal Clear Streaming</h3>
							<p className="text-gray-600 text-sm">Advanced anti-freeze technology ensures uninterrupted viewing experience</p>
						</div>

						{/* 99.9% Server Uptime */}
						<div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
							<div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
								<svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/>
								</svg>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">99.9% Server Uptime</h3>
							<p className="text-gray-600 text-sm">Premium infrastructure with maximum uptime for business continuity</p>
						</div>
					</div>
				</div>

				{/* Benefits section removed */}

				{/* Choose Your Reseller Package */}
				<div id="packages" className="mb-16">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
							Choose Your Reseller Package
						</h2>
						<p className="text-white/70 text-lg">Select the perfect package to start your IPTV business</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{resellerPackages.map((pkg, index) => (
							<div key={pkg.title} className="group">
								<div className="relative">
									{/* Glow effect */}
									<div className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-500 group-hover:blur-2xl ${
										index === 1 ? 'bg-green-500/30' : 'bg-blue-500/20'
									}`} />
									
									<div className="relative bg-gray-800/50 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 group">
										{/* Badge */}
										{pkg.badge && (
											<div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
												<span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-sm font-bold px-4 py-2 rounded-full whitespace-nowrap">
													{pkg.badge}
												</span>
											</div>
										)}
										
										{/* Package Info */}
										<div className="text-center mb-8">
											<p className="text-yellow-400 text-sm mb-2">{pkg.subtitle}</p>
											<h3 className="text-2xl font-bold text-orange-500 mb-4">{pkg.title}</h3>
											<div className="mb-2">
												<span className="text-4xl font-bold text-white">{pkg.price}</span>
											</div>
										</div>

										{/* Features */}
										<ul className="space-y-4 mb-8">
											{pkg.features.map((feature, featureIndex) => (
												<li key={featureIndex} className="flex items-start gap-3">
													<svg className={`w-5 h-5 ${pkg.checkColor} mt-0.5 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
														<path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
													</svg>
													<span className="text-gray-300 text-sm">{feature}</span>
												</li>
											))}
										</ul>

										{/* WhatsApp Button */}
										<div className="flex justify-center items-center mt-6">
											<a
												href="https://wa.me/+447830742770"
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-all duration-200 transform hover:scale-105"
												title="Contact via WhatsApp"
											>
												<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="20" height="20" fill="currentColor">
													<path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.697 4.605 1.91 6.527L4 29l7.684-2.522A12.96 12.96 0 0016 27c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 22c-1.98 0-3.89-.516-5.547-1.494l-.393-.23-4.07 1.337 1.36-3.97-.257-.41A9.96 9.87 0 016 15c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10zm5.203-7.617c-.285-.143-1.687-.832-1.948-.93-.26-.098-.45-.143-.64.143-.19.285-.74.93-.905 1.127-.166.197-.33.222-.61.075-.285-.143-1.207-.44-2.3-1.393-.85-.76-1.426-1.7-1.594-1.99-.166-.285-.017-.44.124-.583.128-.127.285-.33.427-.495.142-.166.19-.285.285-.475.095-.19.048-.357-.024-.5-.072-.143-.64-1.553-.876-2.127-.232-.557-.468-.48-.64-.49-.166-.008-.357-.01-.548-.01-.19 0-.5.072-.76.36-.26.285-.995.98-.995 2.39 0 1.41 1.03 2.77 1.174 2.96.143.19 2.03 3.07 4.924 4.308.687.298 1.223.477 1.642.609.69.22 1.32.19 1.815.115.554-.082 1.687-.698 1.926-1.372.239-.674.239-1.252.166-1.372-.072-.12-.26-.19-.548-.333z"/>
												</svg>
												<span>Get Started</span>
											</a>
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Bottom CTA */}
				<div className="text-center">
					<div className="inline-flex flex-col items-center gap-6 p-8 rounded-3xl bg-gradient-to-r from-white/5 to-white/10 border border-white/20 backdrop-blur-sm">
						<h3 className="text-2xl font-bold text-white">Ready to Start Your IPTV Business?</h3>
						<p className="text-white/70 max-w-md">
							Join our reseller program today and start building your streaming empire with our premium IPTV services.
						</p>
						<div className="flex items-center justify-center">
							<a 
								href="https://wa.me/+447830742770?text=Hello! I want to start my IPTV reseller business." 
								target="_blank" 
								rel="noopener noreferrer"
								className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
							>
								<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.5-.072-.143-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.19 0-.5.072-.76.36-.26.285-.995.98-.995 2.39 0 1.41 1.03 2.77 1.174 2.96.143.19 2.03 3.07 4.924 4.308.687.298 1.223.477 1.642.609.69.22 1.32.19 1.815.115.554-.082 1.687-.698 1.926-1.372.239-.674.239-1.252.166-1.372-.072-.12-.26-.19-.548-.333z"/>
								</svg>
								Get Started
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
