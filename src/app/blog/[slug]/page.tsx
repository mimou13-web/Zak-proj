import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export const metadata = {
	title: "Blog Article | iptvprimego",
};

// Article data
const articles: Record<string, {
	title: string;
	excerpt: string;
	content: string;
	date: string;
	readTime: string;
	category: string;
	author: string;
}> = {
	"best-iptv-2024": {
		title: "How to Choose the Best IPTV Service in 2024",
		excerpt: "Discover the essential criteria for selecting a reliable and quality IPTV service. Our complete guide accompanies you in your choice with expert advice and recommendations.",
		date: "15 Jan 2024",
		readTime: "5 min read",
		category: "Guide",
		author: "iptvprimego Team",
		content: `
			<h2 class="text-2xl font-bold text-white mb-4">Essential Criteria for Choosing an IPTV Service</h2>
			<p class="text-[#00E58F] mb-2">Key point: prioritize reliability, content breadth, and device compatibility.</p>
			<p class="text-white/80 mb-6 leading-relaxed">
				Choosing the best IPTV service in 2024 requires careful consideration of several factors to ensure a high-quality and reliable streaming experience. With numerous providers available, it's essential to know what to look for.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">1. Content Library and Channel Variety</h3>
			<p class="text-[#00E58F] mb-2">Key point: Look for 10,000+ channels and a large, frequently updated VOD library.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				The primary reason for subscribing to an IPTV service is access to content. Look for a provider that offers a wide range of channels, including international, local, sports, news, and entertainment. A diverse Video-on-Demand (VOD) library with movies and series is also a significant plus.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">2. Streaming Quality and Reliability</h3>
			<p class="text-[#00E58F] mb-2">Key point: Prefer HD/4K streams with 99.9%+ uptime and minimal buffering.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				Nobody wants buffering or low-resolution streams. Prioritize services that offer HD, Full HD, and 4K quality. Check for server stability and uptime guarantees. A reliable service should have minimal downtime and provide smooth, uninterrupted viewing.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">3. Device Compatibility</h3>
			<p class="text-[#00E58F] mb-2">Key point: Ensure support for Smart TV, Android, iOS, Windows, Mac, and Fire Stick.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				Ensure the IPTV service is compatible with your preferred devices. Most services support Smart TVs, Android boxes, iOS devices, PCs, and Fire Sticks. Some may also offer dedicated apps, which can enhance the user experience.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">4. Customer Support</h3>
			<p class="text-[#00E58F] mb-2">Key point: 24/7 responsive support via chat, email or WhatsApp.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				Good customer support is crucial, especially if you encounter technical issues. Look for providers that offer 24/7 support through various channels like live chat, email, or WhatsApp. Quick and effective problem resolution is a sign of a reputable service.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">5. Pricing and Plans</h3>
			<p class="text-[#00E58F] mb-2">Key point: Choose transparent pricing with flexible monthly/quarterly/yearly options.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				Compare pricing plans across different providers. While affordability is important, don't compromise on quality. Look for flexible subscription options (monthly, quarterly, annual) and transparent pricing without hidden fees.
			</p>
			
			<h3 class="text-xl font-semibold text-[#00C2FF] mb-3">6. Security and Privacy</h3>
			<p class="text-[#00E58F] mb-2">Key point: Prefer VPN compatibility and encrypted streaming.</p>
			<p class="text-white/80 mb-4 leading-relaxed">
				Ensure the service uses secure connections and respects your privacy. Look for features like VPN compatibility and encrypted streaming to protect your data and online activity.
			</p>
			
			<p class="text-[#00E58F] mb-2">Bottom line: Balance content, quality, compatibility and support for the best experience.</p>
			<p class="text-white/80 mb-6 leading-relaxed">
				By considering these factors, you can make an informed decision and choose an IPTV service that best meets your entertainment needs in 2024.
			</p>
		`
	},
	// Add more articles here
};

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const article = articles[slug];

	if (!article) {
		return (
			<div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 text-white text-center">
				<h1 className="text-3xl font-bold">Article Not Found</h1>
				<p className="mt-4 text-white/70">The article you are looking for does not exist.</p>
				<Link href="/#blog" className="mt-6 inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a]">
					<ArrowLeft className="h-4 w-4" />
					Back to Blog
				</Link>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
			{/* Back to Blog */}
			<Link href="/#blog" className="inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a] mb-8">
				<ArrowLeft className="h-4 w-4" />
				Back to Blog
			</Link>

			{/* Article Header */}
			<div className="mb-8">
				<div className="flex items-center gap-3 mb-4">
					<span className="inline-flex items-center px-3 py-1 rounded-full bg-[#00E58F] text-black text-xs font-medium">
						{article.category}
					</span>
					<div className="flex items-center gap-2 text-white/60 text-sm">
						<Calendar className="h-4 w-4" />
						{article.date}
					</div>
					<div className="flex items-center gap-2 text-white/60 text-sm">
						<Clock className="h-4 w-4" />
						{article.readTime}
					</div>
				</div>
				
				<h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{article.title}</h1>
				<p className="text-xl text-white/70 mb-4">{article.excerpt}</p>
				<p className="text-white/50 text-sm">By {article.author}</p>
			</div>

			{/* Article Content */}
			<div 
				className="prose prose-invert max-w-none"
				dangerouslySetInnerHTML={{ __html: article.content }}
			/>
		</div>
	);
}


