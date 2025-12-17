import Link from "next/link";
import { ArrowLeft, Globe, Clock, Calendar, User, ExternalLink, Trophy } from "lucide-react";

export const metadata = {
	title: "Sport | iptvprimego Blog",
};

const sportArticles = [
	{
		title: "Complete Sports Streaming Guide: Never Miss a Game",
		excerpt: "Master the art of sports streaming with IPTV. Learn how to access live sports, highlights, and exclusive content from around the world.",
		date: "23 Jan 2024",
		readTime: "9 min read",
		author: "Sports Expert",
		image: "⚽",
		featured: true
	},
	{
		title: "Football Streaming: Premier League, Champions League & More",
		excerpt: "Complete guide to streaming football matches. Access Premier League, Champions League, and international games in HD quality.",
		date: "20 Jan 2024",
		readTime: "7 min read",
		author: "Football Analyst",
		image: "🏆"
	},
	{
		title: "Basketball & NBA: Complete Streaming Solutions",
		excerpt: "Stream NBA games, EuroLeague, and international basketball tournaments. Get courtside views with our HD streaming guide.",
		date: "17 Jan 2024",
		readTime: "6 min read",
		author: "Basketball Pro",
		image: "🏀"
	},
	{
		title: "Tennis Grand Slams: Australian Open to US Open",
		excerpt: "Never miss a Grand Slam tennis tournament. Stream Australian Open, French Open, Wimbledon, and US Open in crystal clear quality.",
		date: "14 Jan 2024",
		readTime: "8 min read",
		author: "Tennis Specialist",
		image: "🎾"
	},
	{
		title: "Formula 1 & Motorsports: Live Racing Coverage",
		excerpt: "Experience the thrill of Formula 1, MotoGP, and other motorsports events. Get live coverage and exclusive behind-the-scenes content.",
		date: "11 Jan 2024",
		readTime: "5 min read",
		author: "Racing Expert",
		image: "🏎️"
	},
	{
		title: "Olympic Games & Major Events: Global Sports Coverage",
		excerpt: "Stream Olympic Games, World Cups, and major international sporting events. Access comprehensive coverage from multiple countries.",
		date: "9 Jan 2024",
		readTime: "10 min read",
		author: "Olympic Analyst",
		image: "🏅"
	}
];

export default function SportPage() {
	return (
		<div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 overflow-hidden">
			{/* Background decorative elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl" />
				<div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-full blur-3xl" />
			</div>

			{/* Back to Blog */}
			<Link href="/#blog" className="inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a] mb-8 transition-colors">
				<ArrowLeft className="h-4 w-4" />
				Back to Blog
			</Link>

			{/* Header */}
			<div className="text-center mb-16">
				<div className="inline-flex items-center gap-3 mb-6">
					<div className="h-20 w-20 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
						<Globe className="h-10 w-10 text-white" />
					</div>
				</div>
				<h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mb-6">
					Sport
				</h1>
				<p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
					Never miss a moment of your favorite sports with our comprehensive streaming guides. 
					From football to Formula 1, get live coverage of every major sporting event.
				</p>
			</div>

			{/* Featured Article */}
			{sportArticles.filter(article => article.featured).map((article) => (
				<div key={article.title} className="relative group mb-16">
					<div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-500/20 to-red-500/20 blur-xl transition-all duration-500 group-hover:blur-2xl" />
					
					<div className="relative rounded-3xl bg-gradient-to-r from-white/10 to-white/5 ring-1 ring-white/20 p-8 backdrop-blur-sm">
						<div className="flex flex-col lg:flex-row items-center gap-8">
							<div className="lg:w-2/3 space-y-6">
								<div className="flex items-center gap-3">
									<span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-medium">
										<Trophy className="h-3 w-3 mr-1" />
										Featured Sports Guide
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
								
								<button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg">
									Read Sports Guide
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
				{sportArticles.filter(article => !article.featured).map((article) => (
					<div key={article.title} className="group">
						<div className="relative">
							<div className="absolute inset-0 rounded-2xl bg-orange-500/10 blur-xl transition-all duration-500 group-hover:blur-2xl" />
							
							<div className="relative rounded-2xl bg-gradient-to-br from-white/10 to-white/5 p-6 border border-orange-500/30 hover:border-white/40 transition-all duration-300 group-hover:scale-105 backdrop-blur-sm h-full">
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
								
								<button className="w-full px-4 py-2 bg-orange-500/20 text-orange-300 rounded-lg hover:bg-orange-500/30 transition-colors border border-orange-500/30 hover:border-orange-500/50">
									Read More
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Bottom CTA */}
			<div className="mt-20 text-center">
				<div className="inline-flex flex-col items-center gap-6 p-8 rounded-3xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 backdrop-blur-sm">
					<div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
						<Globe className="h-8 w-8 text-white" />
					</div>
					<h3 className="text-2xl font-bold text-white">Never Miss a Game</h3>
					<p className="text-white/70 max-w-md">
						Get sports streaming tips and updates. Stay informed about major events and never miss your favorite teams in action.
					</p>
					<button className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105">
						Get Sports Updates
					</button>
				</div>
			</div>
		</div>
	);
}




