import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getChannelRegion } from "../../../data/channel-catalog";

type CountryLandingPageProps = {
	params: Promise<{ country: string }>;
};

type Market = {
	slug: string;
	name: string;
	shortName: string;
	languageNote: string;
	highlights: string[];
};

const MARKETS: Market[] = [
	{
		slug: "united-states",
		name: "United States",
		shortName: "USA",
		languageNote: "English-language US networks, sports and entertainment",
		highlights: ["Major US broadcast and cable networks", "Live US sports packages and PPV events", "24/7 movies, series and news channels"],
	},
	{
		slug: "canada",
		name: "Canada",
		shortName: "Canada",
		languageNote: "English and French Canadian channels",
		highlights: ["Canadian English and French channel groups", "Hockey and North American sports coverage", "Kids, movies and general entertainment"],
	},
	{
		slug: "united-kingdom",
		name: "United Kingdom",
		shortName: "UK",
		languageNote: "British TV, sport and entertainment",
		highlights: ["UK entertainment and documentary channels", "Premier League and UK sports coverage", "24/7 movies and series channels"],
	},
	{
		slug: "france",
		name: "France",
		shortName: "France",
		languageNote: "French-language channels and cinema",
		highlights: ["French general-interest and cinema channels", "Live French sport and premium movie channels", "International channels available in France"],
	},
	{
		slug: "australia",
		name: "Australia",
		shortName: "Australia",
		languageNote: "Australian TV and sport",
		highlights: ["Australian free-to-air and entertainment channels", "AFL, NRL and international sport", "Movies and series on demand"],
	},
	{
		slug: "germany",
		name: "Germany",
		shortName: "Germany",
		languageNote: "German-language TV and Bundesliga coverage",
		highlights: ["German general-interest channels", "Bundesliga and European football", "Documentary, kids and movie channels"],
	},
	{
		slug: "italy",
		name: "Italy",
		shortName: "Italy",
		languageNote: "Italian-language TV and cinema",
		highlights: ["Italian entertainment and cinema channels", "Serie A and Italian sport coverage", "Kids and 24/7 series channels"],
	},
	{
		slug: "spain",
		name: "Spain",
		shortName: "Spain",
		languageNote: "Spanish-language TV and football",
		highlights: ["Spanish general-interest channels", "La Liga and Spanish sport coverage", "24/7 movies and series in Spanish"],
	},
	{
		slug: "netherlands",
		name: "Netherlands",
		shortName: "Netherlands",
		languageNote: "Dutch TV and international channels",
		highlights: ["Dutch general-interest channels", "Eredivisie and European football", "24/7 Disney, Max and Netflix-style channels"],
	},
	{
		slug: "sweden",
		name: "Sweden",
		shortName: "Sweden",
		languageNote: "Swedish channels and Nordic entertainment",
		highlights: ["Swedish national channels", "Nordic and international entertainment", "Sport and documentary channels"],
	},
	{
		slug: "denmark",
		name: "Denmark",
		shortName: "Denmark",
		languageNote: "Danish channels and Nordic entertainment",
		highlights: ["Danish national channels", "Nordic and international entertainment", "Sport and documentary channels"],
	},
	{
		slug: "norway",
		name: "Norway",
		shortName: "Norway",
		languageNote: "Norwegian channels and Nordic entertainment",
		highlights: ["Norwegian national channels", "Nordic and international entertainment", "Sport and documentary channels"],
	},
];

function getMarket(slug: string) {
	return MARKETS.find((market) => market.slug === slug);
}

export function generateStaticParams() {
	return MARKETS.map((market) => ({ country: market.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
	params,
}: Pick<CountryLandingPageProps, "params">): Promise<Metadata> {
	const { country } = await params;
	const market = getMarket(country);
	const region = getChannelRegion(country);

	if (!market || !region) notFound();

	return {
		title: `Best IPTV for ${market.shortName} — Channels & Plans | iptvprimego`,
		description: `Looking for IPTV in ${market.name}? Browse ${region.channelCount.toLocaleString()} channel listings across ${region.categories.length} categories, compare EUR plans and confirm availability with support.`,
		alternates: { canonical: `/best-iptv-for-${market.slug}` },
	};
}

export default async function CountryLandingPage({
	params,
}: CountryLandingPageProps) {
	const { country } = await params;
	const market = getMarket(country);
	const region = getChannelRegion(country);

	if (!market || !region) notFound();

	const topCategories = [...region.categories]
		.sort((a, b) => b.channels.length - a.channels.length)
		.slice(0, 6);
	const sampleChannels = region.categories
		.flatMap((category) =>
			category.channels
				.filter(
					(channel) =>
						channel.length <= 50 &&
						!channel.includes("#") &&
						!channel.includes("|") &&
						!channel.includes("NO EVENT")
				)
				.slice(0, 2)
		)
		.slice(0, 12);
	const otherMarkets = MARKETS.filter((item) => item.slug !== market.slug).slice(0, 6);

	const faq = [
		{
			question: `Is iptvprimego available in ${market.name}?`,
			answer: `Yes. iptvprimego serves viewers in ${market.name} and worldwide. Browse the ${market.name} channel listings on this page, then contact support to confirm a specific channel before subscribing.`,
		},
		{
			question: `How much does IPTV cost in ${market.name}?`,
			answer: `Plans start at 12.99€ for one month, with longer plans from 29.99€ (3 months), 45.99€ (6 months) and 69.99€ (12 months). Prices are shown in EUR on the pricing page.`,
		},
		{
			question: `Which devices work in ${market.name}?`,
			answer: `iptvprimego works on Smart TVs, Firestick, Android, iOS, Windows, macOS and web players. See the services page for setup guides for each device.`,
		},
		{
			question: `Can I check the ${market.name} channel list before ordering?`,
			answer: `Yes — open the full ${market.name} channel directory to browse every category and search for a specific channel, or ask support to confirm availability.`,
		},
	];

	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faq.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: { "@type": "Answer", text: item.answer },
		})),
	};

	return (
		<article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>

			<nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
				<Link href="/" className="transition hover:text-emerald-300">
					Home
				</Link>
				<span className="mx-2" aria-hidden="true">
					/
				</span>
				<Link href="/availability" className="transition hover:text-emerald-300">
					Availability
				</Link>
				<span className="mx-2" aria-hidden="true">
					/
				</span>
				<span className="text-white">{market.name}</span>
			</nav>

			<header className="max-w-3xl">
				<h1 className="text-3xl font-bold text-white md:text-5xl">
					Best IPTV for {market.shortName}
				</h1>
				<p className="mt-4 leading-7 text-white/75">
					Stream live TV in {market.name} with iptvprimego:{" "}
					{region.channelCount.toLocaleString()} channel listings across{" "}
					{region.categories.length.toLocaleString()} categories —{" "}
					{market.languageNote.toLowerCase()}. Plans are shown in EUR and
					include HD &amp; 4K quality, a full TV guide (EPG), catch-up TV and
					24/7 support.
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Link
						href="/pricing"
						className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-emerald-300"
					>
						Compare plans
					</Link>
					<Link
						href={`/availability/${market.slug}`}
						className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
					>
						Browse {market.name} channels
					</Link>
				</div>
			</header>

			<section
				className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8"
				aria-labelledby="highlights"
			>
				<h2 id="highlights" className="text-2xl font-semibold text-white">
					IPTV in {market.name} — what you get
				</h2>
				<ul className="mt-4 grid gap-3 text-white/75 md:grid-cols-3">
					{market.highlights.map((highlight) => (
						<li
							key={highlight}
							className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-6"
						>
							{highlight}
						</li>
					))}
				</ul>
				<p className="mt-4 text-sm leading-6 text-white/60">
					Every plan includes access to 25,000+ premium live channels
					worldwide, unlimited on-demand movies and series, and multi-language
					support.
				</p>
			</section>

			<section className="mt-12" aria-labelledby="top-categories">
				<h2 id="top-categories" className="text-2xl font-semibold text-white">
					Top {market.name} channel categories
				</h2>
				<ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{topCategories.map((category) => (
						<li
							key={category.name}
							className="rounded-xl border border-white/10 bg-white/5 p-4"
						>
							<span className="block font-semibold text-white">
								{category.name}
							</span>
							<span className="mt-1 block text-sm text-white/60">
								{category.channels.length.toLocaleString()} channels
							</span>
						</li>
					))}
				</ul>
				{sampleChannels.length > 0 && (
					<p className="mt-5 text-sm leading-6 text-white/60">
						Examples from the {market.name} listings:{" "}
						{sampleChannels.join(", ")}.
					</p>
				)}
				<Link
					href={`/availability/${market.slug}`}
					className="mt-4 inline-block font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
				>
					See the full {market.name} channel list
				</Link>
			</section>

			<section
				className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8"
				aria-labelledby="country-faq"
			>
				<h2 id="country-faq" className="text-2xl font-semibold text-white">
					IPTV in {market.name} — FAQ
				</h2>
				<div className="mt-5 grid gap-5 md:grid-cols-2">
					{faq.map((item) => (
						<div key={item.question}>
							<h3 className="font-semibold text-white">{item.question}</h3>
							<p className="mt-2 text-sm leading-6 text-white/75">
								{item.answer}
							</p>
						</div>
					))}
				</div>
			</section>

			<section className="mt-12" aria-labelledby="other-countries">
				<h2 id="other-countries" className="text-xl font-semibold text-white">
					IPTV in other countries
				</h2>
				<ul className="mt-4 flex flex-wrap gap-2">
					{otherMarkets.map((item) => (
						<li key={item.slug}>
							<Link
								href={`/best-iptv-for-${item.slug}`}
								className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:border-emerald-400/40 hover:text-white"
							>
								Best IPTV for {item.shortName}
							</Link>
						</li>
					))}
					<li>
						<Link
							href="/availability"
							className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:border-emerald-400/40 hover:text-white"
						>
							All countries &amp; regions
						</Link>
					</li>
				</ul>
			</section>

			<section className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8">
				<Link
					href="/pricing"
					className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-emerald-300"
				>
					See plans &amp; pricing
				</Link>
				<Link
					href="/contact"
					className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
				>
					Confirm availability
				</Link>
				<Link
					href="/"
					className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
				>
					Visit the homepage
				</Link>
			</section>
		</article>
	);
}
