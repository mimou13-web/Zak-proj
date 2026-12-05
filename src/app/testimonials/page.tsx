"use client";

import { useState } from "react";

type Testimonial = {
	name: string;
	role: string;
	quote: string;
};

const testimonials: Testimonial[] = [
	{ name: "Alex M.", role: "Sports fan", quote: "The best streaming service I’ve used. Channels load fast and sports are crystal clear." },
	{ name: "Sara K.", role: "Movie lover", quote: "Huge VOD library and great quality. Worth every cent!" },
	{ name: "Daniel R.", role: "Tech enthusiast", quote: "Reliable uptime and works on all my devices flawlessly." },
];

export default function TestimonialsPage() {
	const [index, setIndex] = useState(0);
	const next = () => setIndex((i) => (i + 1) % testimonials.length);
	const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

	return (
		<div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
			<h1 className="text-3xl md:text-4xl font-bold text-white text-center">Testimonials</h1>
			<p className="mt-3 text-center text-white/70">What our customers say about iptvprimego</p>

			<div className="mt-8 rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
				<div className="flex items-center justify-between">
					<button onClick={prev} className="px-3 py-2 rounded-md bg-white/10 ring-1 ring-white/15 text-white hover:bg-white/15">Prev</button>
					<div className="text-center px-4">
						<p className="text-lg md:text-xl text-white font-semibold">“{testimonials[index].quote}”</p>
						<p className="mt-2 text-white/80 text-sm">{testimonials[index].name} • {testimonials[index].role}</p>
					</div>
					<button onClick={next} className="px-3 py-2 rounded-md bg-white/10 ring-1 ring-white/15 text-white hover:bg-white/15">Next</button>
				</div>
			</div>

			<div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
				{testimonials.map((t) => (
					<div key={t.name} className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
						<p className="text-white/90">“{t.quote}”</p>
						<p className="mt-3 text-sm text-white/70">{t.name} — {t.role}</p>
					</div>
				))}
			</div>
		</div>
	);
}



