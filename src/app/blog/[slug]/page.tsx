import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export const metadata = {
  title: "Blog Article | PrimeGo",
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
    title: "How to Choose the Best Live TV Streaming Service in 2026",
    excerpt:
      "Discover the essential criteria for selecting a reliable, high-quality live TV streaming service. Our complete guide supports your decision with expert insights and clear recommendations.",
    date: "15 Jan 2026",
    readTime: "5 min read",
    category: "Guide",
    author: "PrimeGo Team",
    content: `
      <h2 class="text-2xl font-bold text-white mb-4">Essential Criteria for Choosing a Streaming Service</h2>
      <p class="text-[#00E58F] mb-2">Key point: prioritize reliability, content variety, and device compatibility.</p>
      <p class="text-white/80 mb-6 leading-relaxed">
        Choosing the best live TV streaming service in 2026 requires careful evaluation of several factors to ensure a high-quality and stable viewing experience. With many providers available, it is important to know what truly matters.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">1. Content Library and Channel Variety</h3>
      <p class="text-[#00E58F] mb-2">Key point: Look for a broad selection of channels and a regularly updated on-demand library.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        The main reason for subscribing to a streaming service is access to content. Choose a provider that offers a wide range of channels, including international, local, sports, news, and entertainment. A diverse on-demand library with movies and series is also a major advantage.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">2. Streaming Quality and Reliability</h3>
      <p class="text-[#00E58F] mb-2">Key point: Prefer HD/4K playback with high uptime and minimal buffering.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        Nobody wants interruptions or low-quality video. Prioritize services that deliver HD, Full HD, and 4K quality. Check for server stability and reliability guarantees. A dependable provider should offer smooth, consistent playback with minimal downtime.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">3. Device Compatibility</h3>
      <p class="text-[#00E58F] mb-2">Key point: Ensure support for Smart TV, Android, iOS, Windows, Mac, and Fire Stick.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        Make sure the service works on your preferred devices. Most modern streaming platforms support Smart TVs, Android boxes, iOS devices, PCs, and Fire Stick. Dedicated apps can further enhance usability and performance.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">4. Customer Support</h3>
      <p class="text-[#00E58F] mb-2">Key point: 24/7 responsive support via chat, email or WhatsApp.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        Reliable customer support is crucial if you encounter technical issues. Look for providers that offer around-the-clock assistance through multiple channels. Fast and effective problem resolution is a strong sign of professionalism.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">5. Pricing and Plans</h3>
      <p class="text-[#00E58F] mb-2">Key point: Choose transparent pricing with flexible monthly, quarterly, or yearly plans.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        Compare pricing across different providers. While affordability matters, quality should remain a priority. Look for clear pricing structures without hidden fees and flexible subscription options.
      </p>

      <h3 class="text-xl font-semibold text-[#00C2FF] mb-3">6. Security and Privacy</h3>
      <p class="text-[#00E58F] mb-2">Key point: Prefer encrypted streaming and VPN compatibility.</p>
      <p class="text-white/80 mb-4 leading-relaxed">
        Choose services that use secure connections and respect user privacy. Features like encrypted playback and VPN compatibility help protect your data and online activity.
      </p>

      <p class="text-[#00E58F] mb-2">Bottom line: Balance content, quality, compatibility and support for the best experience.</p>
      <p class="text-white/80 mb-6 leading-relaxed">
        By evaluating these factors, you can confidently select a live TV streaming service that best fits your entertainment needs in 2026.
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
