import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChannelSearch from "../../../components/ChannelSearch";
import { getChannelRegion, getChannelRegions } from "../../../data/channel-catalog";

type ChannelPageProps = {
	params: Promise<{ country: string }>;
};

function getMarketLabel(name: string) {
	const labels: Record<string, string> = {
		"United States": "USA",
		"United Kingdom": "UK",
		"United Arab Emirates": "UAE",
	};

	return labels[name] ?? name;
}

export function generateStaticParams() {
	return getChannelRegions().map((region) => ({ country: region.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
	params,
}: Pick<ChannelPageProps, "params">): Promise<Metadata> {
	const { country } = await params;
	const region = getChannelRegion(country);

	if (!region) notFound();

	return {
		title: `IPTV in ${getMarketLabel(region.name)}: Channels & Plans | iptvprimego`,
		description: `Explore ${region.channelCount.toLocaleString()} channel listings across ${region.categories.length} categories for ${region.name}. Compare plans in EUR and confirm availability before subscribing.`,
		alternates: { canonical: `/availability/${region.slug}` },
	};
}

export default async function CountryChannelsPage({
	params,
}: ChannelPageProps) {
	const { country } = await params;
	const region = getChannelRegion(country);

	if (!region) notFound();

	return (
		<article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
			<nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
				<Link href="/availability" className="transition hover:text-emerald-300">
					Channel directory
				</Link>
				<span className="mx-2" aria-hidden="true">
					/
				</span>
				<span className="text-white">{region.name}</span>
			</nav>

			<header className="max-w-3xl">
				<h1 className="text-3xl font-bold text-white md:text-5xl">
					IPTV channels and plans in {region.name}
				</h1>
				<p className="mt-4 leading-7 text-white/75">
					Explore {region.channelCount.toLocaleString()} channel listings across{" "}
					{region.categories.length.toLocaleString()} categories for{" "}
					{region.name}. Compare plans, displayed in EUR, and contact support to
					confirm a specific channel before subscribing.
				</p>
				<div className="mt-6 flex flex-wrap gap-3">
					<Link
						href="/pricing"
						className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-emerald-300"
					>
						Compare plans
					</Link>
					<Link
						href="/"
						className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
					>
						Visit the homepage
					</Link>
				</div>
			</header>

			<section
				className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6"
				aria-label="Filter channel listings"
			>
				<ChannelSearch targetId="channel-groups" />
			</section>

			<section
				id="channel-groups"
				className="mt-8 space-y-3"
				aria-label={`${region.name} channel categories`}
			>
				{region.categories.map((category) => (
					<details
						key={category.name}
						data-channel-category
						className="group rounded-xl border border-white/10 bg-white/5"
					>
						<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-white marker:hidden">
							<span>{category.name}</span>
							<span className="shrink-0 text-sm font-normal text-white/55">
								{category.channels.length.toLocaleString()} channels
							</span>
						</summary>
						<ul className="grid gap-x-6 border-t border-white/10 px-5 py-4 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-3">
							{category.channels.map((channel) => (
								<li
									key={channel}
									data-channel-name={channel}
									className="py-1.5"
								>
									{channel}
								</li>
							))}
						</ul>
					</details>
				))}
			</section>

			<section className="mt-12 flex flex-wrap gap-4 border-t border-white/10 pt-8">
				<Link
					href="/availability"
					className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
				>
					Browse all countries and regions
				</Link>
				<Link
					href="/contact"
					className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-emerald-300"
				>
					Confirm availability
				</Link>
			</section>
		</article>
	);
}
