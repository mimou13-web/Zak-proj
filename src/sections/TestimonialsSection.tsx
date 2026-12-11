"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const reviewImages = [
	'/reviews/WhatsApp Image 2025-08-27 at 12.00.58_123a1af8.jpg',
	'/reviews/WhatsApp Image 2025-08-27 at 12.00.58_8b593ad0.jpg',
	'/reviews/WhatsApp Image 2025-08-27 at 12.00.59_3cacebb5.jpg',
	'/reviews/WhatsApp Image 2025-08-27 at 12.00.59_d298f97f.jpg',
	'/reviews/WhatsApp Image 2025-08-27 at 12.01.00_09d3e348.jpg',
];

export default function TestimonialsSection({ asSection = false }: { asSection?: boolean }) {
	const [index, setIndex] = useState(0);
	const [isAutoPlaying, setIsAutoPlaying] = useState(true);
	const Heading = asSection ? "h2" : "h1";

	const next = () => setIndex((i) => (i + 1) % reviewImages.length);
	const prev = () => setIndex((i) => (i - 1 + reviewImages.length) % reviewImages.length);

	// Auto-play functionality
	useEffect(() => {
		if (!isAutoPlaying) return;

		const interval = setInterval(() => {
			next();
		}, 3000); // Change every 3 seconds

		return () => clearInterval(interval);
	}, [isAutoPlaying, index]);

	// Pause auto-play when user interacts
	const handleManualNavigation = (direction: 'next' | 'prev') => {
		setIsAutoPlaying(false);
		if (direction === 'next') {
			next();
		} else {
			prev();
		}
		// Resume auto-play after 5 seconds of inactivity
		setTimeout(() => setIsAutoPlaying(true), 5000);
	};

	return (
		<section id="testimonials" className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
		<Heading className="text-3xl md:text-4xl font-bold text-white text-center"><span>Customer </span><span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">Reviews</span></Heading>
			<p className="mt-3 text-center text-white/70 max-w-2xl mx-auto">
				Browse feedback shared with iptvprimego. Individual experiences may vary.
			</p>
			<div className="mt-8 rounded-2xl p-6 flex flex-col items-center">
				<div className="relative w-full max-w-md flex flex-col items-center">
					{/* Navigation buttons positioned on left and right */}
					<div className="absolute inset-0 flex items-center justify-between pointer-events-none z-10">
						<button
							suppressHydrationWarning={true}
							onClick={() => handleManualNavigation('prev')}
							className="pointer-events-auto px-3 py-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/40 -ml-4"
						>
							<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
							</svg>
						</button>
						<button
							suppressHydrationWarning={true}
							onClick={() => handleManualNavigation('next')}
							className="pointer-events-auto px-3 py-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/40 -mr-4"
						>
							<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
							</svg>
						</button>
					</div>

					<div className="w-full aspect-[4/5] flex items-center justify-center rounded-xl shadow-lg overflow-hidden">
						<Image
							src={reviewImages[index]}
							alt={`Customer review ${index + 1}`}
							fill
							className="object-contain transition-opacity duration-500"
							loading="lazy"
						/>
					</div>

					{/* Counter and auto-play indicator */}
					<div className="mt-4 text-center">
						<span className="text-white/70 text-sm">{index + 1} / {reviewImages.length}</span>
						{isAutoPlaying && (
							<div className="mt-2 flex justify-center">
								<div className="flex space-x-1">
									{reviewImages.map((_, i) => (
										<div
											key={i}
											className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-emerald-400' : 'bg-white/30'
												}`}
										/>
									))}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}


