import Link from "next/link";
import { ArrowLeft, TrendingUp, Clock, Calendar, User, ExternalLink, BarChart3 } from "lucide-react";

export const metadata = {
	title: "Comparison | iptvprimego Blog",
};

const comparisonArticles = [
	{
		title: "iptvprimego vs Competitors: Why We Lead the Market",
		excerpt: "Comprehensive analysis comparing iptvprimego with major IPTV providers. Discover what sets us apart in terms of quality, reliability, and customer satisfaction.",
		date: "22 Jan 2024",
		readTime: "10 min read",
		author: "Analytics Team",
		image: "📊",
		featured: true
	},
	{
		title: "Free vs Paid IPTV: The Complete Breakdown",
		excerpt: "Detailed comparison of free and paid IPTV services. Understand the trade-offs, risks, and benefits of each option.",
		date: "19 Jan 2024",
		readTime: "7 min read",
		author: "Market Analyst",
		image: "⚖️"
	},
	{
		title: "IPTV vs Cable TV: Cost Analysis 2024",
		excerpt: "Financial comparison between IPTV and traditional cable TV services. See how much you can save with modern streaming solutions.",
		date: "16 Jan 2024",
		readTime: "6 min read",
		author: "Finance Expert",
		image: "💰"
	},
	{
		title: "Streaming Quality: 720p vs 1080p vs 4K",
		excerpt: "Visual quality comparison across different resolutions. Learn which quality level is best for your viewing needs and internet speed.",
		date: "13 Jan 2024",
		readTime: "5 min read",
		author: "Video Quality Specialist",
		image: "🎬"
	},
	{
		title: "Device Performance: Smart TV vs Android Box vs Fire Stick",
		excerpt: "Performance comparison across different streaming devices. Find the best device for your IPTV experience.",
		date: "11 Jan 2024",
		readTime: "8 min read",
		author: "Device Tester",
		image: "📱"
	},
	{
		title: "Monthly vs Annual Plans: Which Saves More?",
		excerpt: "Cost analysis of different subscription plans. Calculate your savings and find the most economical option.",
		date: "9 Jan 2024",
		readTime: "4 min read",
		author: "Pricing Analyst",
		image: "📅"
	}
];

export default function ComparisonPage() {
	return (
		<div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 overflow-hidden">
			{/* Enhanced Background decorative elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-emerald-500/15 to-green-500/15 rounded-full blur-3xl animate-pulse" />
				<div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 rounded-full blur-2xl animate-pulse delay-500" />
			</div>

			{/* Enhanced Back to Blog */}
			<Link href="/#blog" className="inline-flex items-center gap-3 text-[#00E58F] hover:text-[#0cd49a] mb-8 transition-colors group">
				<div className="h-8 w-8 rounded-lg bg-[#00E58F]/20 flex items-center justify-center group-hover:bg-[#00E58F]/30 transition-colors">
					<ArrowLeft className="h-4 w-4" />
				</div>
				<span className="font-medium">Back to Blog</span>
			</Link>

			{/* Enhanced Header */}
			<div className="text-center mb-16">
				<div className="inline-flex items-center gap-4 mb-8">
					<div className="h-24 w-24 rounded-3xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center shadow-2xl shadow-emerald-500/25">
						<TrendingUp className="h-12 w-12 text-white" />
					</div>
					<div className="h-16 w-1 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full" />
				</div>
				<h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 mb-6 leading-tight">
					Comparison
				</h1>
				<p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
					Make informed decisions with our comprehensive comparisons and analysis. 
					We break down the details so you can choose the best IPTV solution for your needs.
				</p>
			</div>

			{/* Enhanced Featured Article */}
			{comparisonArticles.filter(article => article.featured).map((article) => (
				<div key={article.title} className="relative mb-16">
					<div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/25 to-green-500/25 blur-2xl" />
					
					<div className="relative rounded-3xl bg-gradient-to-r from-white/15 to-white/8 ring-1 ring-white/25 p-10 backdrop-blur-sm border border-emerald-500/20">
						<div className="flex flex-col lg:flex-row items-center gap-10">
							<div className="lg:w-2/3 space-y-6">
								<div className="flex items-center gap-4">
									<span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-green-500/30 border border-emerald-500/40 text-emerald-200 text-sm font-medium shadow-lg">
										<BarChart3 className="h-3 w-3 mr-1" />
										Featured Analysis
									</span>
									<div className="flex items-center gap-2 text-white/70 text-sm bg-white/10 px-3 py-1 rounded-full">
										<Calendar className="h-4 w-4" />
										<span>{article.date}</span>
									</div>
								</div>
								
								<h2 className="text-4xl font-bold text-white leading-tight">
									{article.title}
								</h2>
								
								<p className="text-white/90 text-lg leading-relaxed">
									{article.excerpt}
								</p>
								
								<div className="flex items-center gap-6 text-sm text-white/70">
									<div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
										<Clock className="h-4 w-4" />
										<span>{article.readTime}</span>
									</div>
									<div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
										<User className="h-4 w-4" />
										<span>{article.author}</span>
									</div>
								</div>
								
								<button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl shadow-2xl shadow-emerald-500/25 transition-all duration-300 transform scale-105">
									Read Full Analysis
									<ExternalLink className="h-5 w-5" />
								</button>
							</div>
							
							<div className="lg:w-1/3">
								<div className="text-9xl text-center drop-shadow-2xl">{article.image}</div>
							</div>
						</div>
					</div>
				</div>
			))}

			{/* Enhanced All Articles Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{comparisonArticles.filter(article => !article.featured).map((article) => (
					<div key={article.title} className="relative">
						<div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-green-500/20 blur-xl" />
						
						<div className="relative rounded-2xl bg-gradient-to-br from-white/15 to-white/8 p-8 border border-emerald-500/30 backdrop-blur-sm shadow-xl">
							<div className="text-5xl text-center mb-6 drop-shadow-lg">{article.image}</div>
							
							<h3 className="text-white font-bold text-xl mb-4 leading-tight">
								{article.title}
							</h3>
							
							<p className="text-white/80 text-sm mb-6 leading-relaxed">
								{article.excerpt}
							</p>
							
							<div className="flex items-center justify-between text-xs text-white/60 mb-6">
								<div className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded-lg">
									<Calendar className="h-3 w-3" />
									<span>{article.date}</span>
								</div>
								<div className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded-lg">
									<Clock className="h-3 w-3" />
									<span>{article.readTime}</span>
								</div>
							</div>
							
							<button className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500/30 to-green-500/30 text-emerald-200 rounded-xl border border-emerald-500/40 shadow-lg font-medium">
								Read More
							</button>
						</div>
					</div>
				))}
			</div>

			{/* Enhanced Bottom CTA */}
			<div className="mt-20 text-center">
				<div className="inline-flex flex-col items-center gap-8 p-10 rounded-3xl bg-gradient-to-r from-emerald-500/15 to-green-500/15 border border-emerald-500/30 backdrop-blur-sm shadow-2xl">
					<div className="h-20 w-20 rounded-3xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center shadow-2xl shadow-emerald-500/25">
						<TrendingUp className="h-10 w-10 text-white" />
					</div>
					<h3 className="text-3xl font-bold text-white">Get Comparison Updates</h3>
					<p className="text-white/80 max-w-md text-lg">
						Stay informed about the latest market comparisons and make better decisions with our expert analysis.
					</p>
					<button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-xl shadow-2xl shadow-emerald-500/25 text-lg">
						Subscribe to Comparisons
					</button>
				</div>
			</div>
		</div>
	);
}
