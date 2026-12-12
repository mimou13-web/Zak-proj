import type { Metadata } from "next";
import Link from "next/link";
import { getChannelRegions } from "../../data/channel-catalog";

export const metadata: Metadata = {
	title: "IPTV Channels by Country and Region | iptvprimego",
	description:
		"Browse channel listings by country and region. Explore category-grouped channel selections and compare iptvprimego plans.",
	alternates: { canonical: "/availability" },
};

export default function AvailabilityPage() {
	const channelRegions = getChannelRegions();

	return (
		<article className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
			<header className="text-center">
				<h1 className="text-3xl md:text-5xl font-bold text-white">
					IPTV channels by country and region
				</h1>
				<p className="mt-4 mx-auto max-w-3xl text-white/75 leading-7">
					Choose a country or region to browse its channel listings, grouped by
					category. Channel availability may change, so contact support if you
					need to confirm a specific selection.
				</p>
			</header>

			<section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
				<h2 className="text-2xl font-semibold text-white">
					Worldwide service and international channels
				</h2>
				<p className="mt-3 text-white/75 leading-7">
					Browse the available channel selections below. Current plan prices
					are displayed in euros (EUR) on the pricing page.
				</p>
				<div className="mt-6 flex flex-wrap gap-4">
					<Link
						href="/pricing"
						className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-emerald-300"
					>
						View pricing plans
					</Link>
					<Link
						href="/contact"
						className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10"
					>
						Ask about availability
					</Link>
				</div>
			</section>

			<section className="mt-12" aria-labelledby="channel-regions">
				<h2 id="channel-regions" className="text-2xl font-semibold text-white">
					Choose a country or region
				</h2>
				<p className="mt-3 max-w-3xl text-white/75 leading-7">
					Select a location to view its channel names and categories.
				</p>
				<ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
					{channelRegions.map((region) => (
						<li
							key={region.slug}
							className="rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-emerald-400/40 hover:bg-white/10"
						>
							<Link
								href={`/availability/${region.slug}`}
								className="flex h-full flex-col items-center justify-center gap-1 px-4 py-3 text-center"
							>
								<span className="text-sm font-semibold text-white">
									{region.name}
								</span>
								<span className="text-xs text-white/60">
									{region.channelCount.toLocaleString()} channels
								</span>
							</Link>
						</li>
					))}
				</ul>
			</section>

			<section className="mt-12" aria-labelledby="availability-faq">
				<h2 id="availability-faq" className="text-2xl font-semibold text-white">
					Availability questions
				</h2>
				<div className="mt-5 grid gap-5 md:grid-cols-3">
					<div className="rounded-xl border border-white/10 bg-white/5 p-5">
						<h3 className="font-semibold text-white">
							How do I view channels for a country?
						</h3>
						<p className="mt-2 text-sm leading-6 text-white/75">
							Choose a country or region above to see its channel listings,
							grouped by category.
						</p>
					</div>
					<div className="rounded-xl border border-white/10 bg-white/5 p-5">
						<h3 className="font-semibold text-white">
							What currency are prices shown in?
						</h3>
						<p className="mt-2 text-sm leading-6 text-white/75">
							Plan prices on our website are displayed in euros (EUR). Review
							the pricing page before subscribing.
						</p>
					</div>
					<div className="rounded-xl border border-white/10 bg-white/5 p-5">
						<h3 className="font-semibold text-white">
							How do I confirm a country lineup?
						</h3>
						<p className="mt-2 text-sm leading-6 text-white/75">
							Contact support before ordering if you need to verify a specific
							country&apos;s channels.
						</p>
					</div>
				</div>
			</section>
		</article>
	);
}
