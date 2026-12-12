"use client";

import { useEffect, useRef } from "react";

type ChannelSearchProps = {
	targetId: string;
};

export default function ChannelSearch({ targetId }: ChannelSearchProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const statusRef = useRef<HTMLParagraphElement>(null);

	useEffect(() => {
		const input = inputRef.current;
		const container = document.getElementById(targetId);
		const status = statusRef.current;

		if (!input || !container || !status) {
			console.error("Channel search could not find its directory elements.");
			return;
		}

		const entries = Array.from(
			container.querySelectorAll<HTMLLIElement>("[data-channel-name]"),
		);
		const categories = Array.from(
			container.querySelectorAll<HTMLDetailsElement>("[data-channel-category]"),
		);

		const updateResults = () => {
			const query = input.value.trim().toLocaleLowerCase();
			let matchCount = 0;

			for (const entry of entries) {
				const matches =
					!query ||
					(entry.dataset.channelName ?? "")
						.toLocaleLowerCase()
						.includes(query);
				entry.hidden = !matches;
				if (matches) matchCount += 1;
			}

			for (const category of categories) {
				const hasMatches =
					category.querySelector('[data-channel-name]:not([hidden])') !== null;
				category.hidden = Boolean(query) && !hasMatches;
				category.open = Boolean(query) && hasMatches;
			}

			status.textContent = query
				? matchCount > 0
					? `${matchCount.toLocaleString()} matching channel listings.`
					: `No channel listings match "${input.value.trim()}".`
				: "Browse the category lists below or search channel names.";
		};

		input.addEventListener("input", updateResults);
		updateResults();

		return () => input.removeEventListener("input", updateResults);
	}, [targetId]);

	return (
		<div className="grid gap-2">
			<label
				htmlFor="channel-search"
				className="text-sm font-medium text-white/80"
			>
				Search channel names
			</label>
			<input
				ref={inputRef}
				id="channel-search"
				type="search"
				placeholder="Enter a channel name"
				className="w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2.5 text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
			/>
			<p ref={statusRef} className="text-sm text-white/60" aria-live="polite">
				Browse the category lists below or search channel names.
			</p>
		</div>
	);
}
