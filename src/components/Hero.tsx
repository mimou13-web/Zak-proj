"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Wifi, Cog, MessageCircle, Play } from "lucide-react";
import SportsLogosMarquee from "@/sections/SportsLogosMarquee";

export default function Hero() {
	return (
		<section className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden">
			{/* Gradient blobs to match reference (orange at left, cyan at right) */}
			<div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-orange-400/35 blur-3xl" />
			<div className="pointer-events-none absolute -top-12 right-8 h-60 w-60 rounded-full bg-cyan-400/35 blur-3xl" />
			<div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_50%_-20%,rgba(124,58,237,0.35),rgba(0,0,0,0))]" />
			<div className="mx-auto max-w-5xl px-4 sm:px-6">
				<motion.h1
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-center text-4xl md:text-6xl font-extrabold tracking-tight text-white"
				>
					BEST IPTV SERVICE
				</motion.h1>
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.05 }}
					className="mt-2 text-center text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#00E58F] to-[#00C2FF]"
				>
					SUBSCRIPTION
				</motion.p>

				{/* Sports Logos Marquee */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="mt-8 mb-8"
				>
					<SportsLogosMarquee />
				</motion.div>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.12 }}
					className="mt-5 text-center text-base md:text-lg text-white/80 max-w-3xl mx-auto"
				>
					Welcome to the #1 Global IPTV Service! Stream over +25,000 channels, including sports, movies, news, and international TV, all in HD and 4K. Our IPTV subscription works worldwide, on all devices: Smart TV, Firestick, iOS, Android, and more.
				</motion.p>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="mt-8 flex items-center justify-center gap-3"
				>
					<Link
						href="/#pricing"
						className="inline-flex items-center justify-center rounded-md bg-[#00E58F] px-6 py-3 text-sm font-semibold text-black shadow-sm hover:bg-[#0cd49a] active:bg-[#00E58F] transition-colors">
						Get Started Now
					</Link>
					<Link
						href="#demo"
						className="inline-flex items-center justify-center gap-2 rounded-md bg-white/10 ring-1 ring-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors">
						<Play className="h-4 w-4" />
						Watch Demo
					</Link>
				</motion.div>

				{/* Side decorations and badge to match reference */}
				<div className="hidden md:block absolute left-8 bottom-24">
					<div className="h-10 w-10 rounded-full bg-fuchsia-500/20 ring-1 ring-white/15 flex items-center justify-center text-fuchsia-300">
						<Wifi className="h-5 w-5" />
					</div>
				</div>
				<div className="hidden md:block absolute right-10 bottom-24">
					<div className="h-10 w-10 rounded-full bg-fuchsia-500/20 ring-1 ring-white/15 flex items-center justify-center text-fuchsia-300">
						<Cog className="h-5 w-5" />
					</div>
				</div>
				<div className="hidden md:block absolute right-6 bottom-6">
					<div className="h-10 w-10 rounded-full bg-green-500/25 ring-1 ring-white/15 flex items-center justify-center text-green-300">
						<MessageCircle className="h-5 w-5" />
					</div>
				</div>
				<div className="hidden md:block absolute right-6 top-1/3">
					<div className="flex items-center gap-3 rounded-xl bg-white/10 ring-1 ring-white/15 px-4 py-2 text-sm text-white/90 shadow-sm">
						<span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-tr from-emerald-500 to-cyan-500 text-black font-bold text-xs">
							▶
						</span>
						<span>IP TV
							<span className="ml-2 font-semibold">iptvprimego</span>
						</span>
					</div>
				</div>

				<div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
					<div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
						<p className="text-2xl md:text-3xl font-extrabold text-[#00E58F]">+25000</p>
						<p className="text-sm text-white/70">TV Channels</p>
					</div>
					<div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
						<p className="text-2xl md:text-3xl font-extrabold text-[#00C2FF]">50,000+</p>
						<p className="text-sm text-white/70">Movies & Series</p>
					</div>
					<div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5">
						<p className="text-2xl md:text-3xl font-extrabold text-[#A050FF]">99.99%</p>
						<p className="text-sm text-white/70">Uptime</p>
					</div>
				</div>
			</div>
		</section>
	);
}


