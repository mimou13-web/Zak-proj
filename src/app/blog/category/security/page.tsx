import Link from "next/link";
import { ArrowLeft, Shield, Clock, Calendar, User, ExternalLink, Lock } from "lucide-react";

export const metadata = {
	title: "Security | iptvprimego Blog",
};

const securityArticles = [
	{
		title: "Complete IPTV Security Guide: Protect Your Privacy",
		excerpt: "Essential security practices for IPTV users. Learn how to protect your privacy, secure your connection, and avoid common security risks.",
		date: "24 Jan 2024",
		readTime: "11 min read",
		author: "Security Expert",
		image: "🔒",
		featured: true
	},
	{
		title: "VPN for IPTV: Why You Need It and How to Choose",
		excerpt: "Comprehensive guide to using VPNs with IPTV services. Understand the benefits, risks, and how to select the best VPN provider.",
		date: "21 Jan 2024",
		readTime: "8 min read",
		author: "VPN Specialist",
		image: "🛡️"
	},
	{
		title: "Legal IPTV: Understanding Copyright and Streaming Laws",
		excerpt: "Navigate the complex world of IPTV legality. Learn about copyright laws, licensing, and how to ensure your streaming is legal.",
		date: "18 Jan 2024",
		readTime: "9 min read",
		author: "Legal Advisor",
		image: "⚖️"
	},
	{
		title: "Device Security: Protecting Your Smart TV and Streaming Devices",
		excerpt: "Secure your streaming devices from malware and unauthorized access. Essential security tips for Smart TVs, Android boxes, and more.",
		date: "15 Jan 2024",
		readTime: "7 min read",
		author: "Device Security Pro",
		image: "📱"
	},
	{
		title: "Safe IPTV Apps: How to Identify Legitimate Applications",
		excerpt: "Learn to distinguish between safe and potentially harmful IPTV applications. Protect your device and data from malicious software.",
		date: "12 Jan 2024",
		readTime: "6 min read",
		author: "App Security Expert",
		image: "📱"
	},
	{
		title: "Privacy Protection: Keeping Your Streaming Habits Private",
		excerpt: "Maintain your privacy while streaming IPTV content. Learn about data protection, anonymous browsing, and privacy tools.",
		date: "10 Jan 2024",
		readTime: "8 min read",
		author: "Privacy Specialist",
		image: "👁️"
	}
];

export default function SecurityPage() {
	return (
		<div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 overflow-hidden">
			{/* Background decorative elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-full blur-3xl" />
				<div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl" />
			</div>

			{/* Back to Blog */}
			<Link href="/#blog" className="inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a] mb-8 transition-colors">
				<ArrowLeft className="h-4 w-4" />
				Back to Blog
			</Link>

			{/* Header */}
			<div className="text-center mb-16">
				<div className="inline-flex items-center gap-3 mb-6">
					<div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-500 flex items-center justify-center">
						<Shield className="h-10 w-10 text-white" />
					</div>
				</div>
				<h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 mb-6">
					Security
				</h1>
				<p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
					Stay safe and secure while enjoying IPTV content. Our security guides help you protect your privacy, 
					secure your devices, and understand the legal aspects of streaming.
				</p>
			</div>

			{/* Featured Article */}
			{securityArticles.filter(article => article.featured).map((article) => (
				<div key={article.title} className="relative group mb-16">
					<div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-500/20 to-indigo-500/20 blur-xl transition-all duration-500 group-hover:blur-2xl" />
					
					<div className="relative rounded-3xl bg-gradient-to-r from-white/10 to-white/5 ring-1 ring-white/20 p-8 backdrop-blur-sm">
						<div className="flex flex-col lg:flex-row items-center gap-8">
							<div className="lg:w-2/3 space-y-6">
								<div className="flex items-center gap-3">
									<span className="inline-flex items-center px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-medium">
										<Lock className="h-3 w-3 mr-1" />
										Featured Security Guide
									</span>
									<div className="flex items-center gap-2 text-white/60 text-sm">
										<Calendar className="h-4 w-4" />
										<span>{article.date}</span>
									</div>
								</div>
								
								<h2 className="text-3xl font-bold text-white leading-tight">
									{article.title}
								</h2>
								
								<p className="text-white/80 text-lg leading-relaxed">
									{article.excerpt}
								</p>
								
								<div className="flex items-center gap-4 text-sm text-white/60">
									<div className="flex items-center gap-2">
										<Clock className="h-4 w-4" />
										<span>{article.readTime}</span>
									</div>
									<div className="flex items-center gap-2">
										<User className="h-4 w-4" />
										<span>{article.author}</span>
									</div>
								</div>
								
								<button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-semibold rounded-lg hover:from-violet-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-105 shadow-lg">
									Read Security Guide
									<ExternalLink className="h-4 w-4" />
								</button>
							</div>
							
							<div className="lg:w-1/3">
								<div className="text-8xl text-center">{article.image}</div>
							</div>
						</div>
					</div>
				</div>
			))}

			{/* All Articles Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{securityArticles.filter(article => !article.featured).map((article) => (
					<div key={article.title} className="group">
						<div className="relative">
							<div className="absolute inset-0 rounded-2xl bg-violet-500/10 blur-xl transition-all duration-500 group-hover:blur-2xl" />
							
							<div className="relative rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-6 border border-violet-500/30 hover:border-white/40 transition-all duration-300 group-hover:scale-105 backdrop-blur-sm h-full">
								<div className="text-4xl text-center mb-4">{article.image}</div>
								
								<h3 className="text-white font-semibold text-lg mb-3 leading-tight">
									{article.title}
								</h3>
								
								<p className="text-white/70 text-sm mb-4 leading-relaxed">
									{article.excerpt}
								</p>
								
								<div className="flex items-center justify-between text-xs text-white/50 mb-4">
									<div className="flex items-center gap-2">
										<Calendar className="h-3 w-3" />
										<span>{article.date}</span>
									</div>
									<div className="flex items-center gap-2">
										<Clock className="h-3 w-3" />
										<span>{article.readTime}</span>
									</div>
								</div>
								
								<button className="w-full px-4 py-2 bg-violet-500/20 text-violet-300 rounded-lg hover:bg-violet-500/30 transition-colors border border-violet-500/30 hover:border-violet-500/50">
									Read More
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Bottom CTA */}
			<div className="mt-20 text-center">
				<div className="inline-flex flex-col items-center gap-6 p-8 rounded-3xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border border-violet-500/20 backdrop-blur-sm">
					<div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-500 flex items-center justify-center">
						<Shield className="h-8 w-8 text-white" />
					</div>
					<h3 className="text-2xl font-bold text-white">Stay Secure</h3>
					<p className="text-white/70 max-w-md">
						Get the latest security updates and tips. Protect your privacy and enjoy safe, legal IPTV streaming.
					</p>
					<button className="px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-semibold rounded-lg hover:from-violet-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-105">
						Get Security Updates
					</button>
				</div>
			</div>
		</div>
	);
}




