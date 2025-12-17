import FAQAccordion from "@/components/FAQAccordion";

export const metadata = {
	title: "Frequently Asked Questions | iptvprimego",
};

const faqs = [
	{ question: "What is IPTV?", answer: "Internet Protocol Television - Stream TV channels over the internet with **HD/4K** quality and **10,000+ channels**." },
	{ question: "Which devices are supported?", answer: "**Smart TV**, **Firestick**, **Android/iOS**, **MAG Box**, **PC**, **Web Player** - All devices supported!" },
	{ question: "Do you offer VOD?", answer: "**50,000+ Movies & Series** on-demand with **VOD** library updated daily." },
	{ question: "Is there 24/7 support?", answer: "**24/7 Customer Support** via **Live Chat**, **Email**, and **WhatsApp**." },
	{ question: "How fast is channel zapping?", answer: "**Ultra-fast zapping** with **CDN servers** and **99.99% uptime** guarantee." },
	{ question: "Do you offer free trials?", answer: "**1-Month plan** available for testing. **No hidden fees**, **instant activation**." },
	{ question: "Can I use on multiple devices?", answer: "**Multi-device support** - Use on **Smart TV**, **Phone**, **Tablet**, **PC** simultaneously." },
	{ question: "Is streaming secure?", answer: "**256-bit encryption**, **VPN compatible**, **secure streaming** with **anti-blocking** technology." },
	{ question: "How to install IPTV app?", answer: "**Easy setup** - Download **IPTV app**, enter **M3U playlist**, start streaming in **2 minutes**." },
	{ question: "What are the payment methods?", answer: "**PayPal**, **Credit Card**, **Crypto** - **Secure payments** with **instant activation**." },
];

export default function FAQPage() {
	return (
		<div className="min-h-screen bg-gray-900 pt-24">
			<div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
						Questions <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">Fréquentes</span>
					</h1>
					<p className="text-xl text-white/80 max-w-2xl mx-auto">
						Trouvez des réponses aux questions courantes sur IPTV et notre service premium
					</p>
				</div>

				{/* FAQ Content */}
				<div className="relative">
					<div className="absolute inset-0 bg-gradient-to-r from-[#00E58F]/5 via-transparent to-[#00C2FF]/5 rounded-2xl"></div>
					<div className="relative">
						<FAQAccordion faqs={faqs} />
					</div>
				</div>

				{/* Additional Info */}
				<div className="mt-12 text-center">
					<div className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-6">
						<h3 className="text-xl font-semibold text-white mb-3">
							Besoin d&apos;aide supplémentaire ?
						</h3>
						<p className="text-white/70 mb-4">
							Notre équipe support est disponible 24/7 pour vous aider
						</p>
						<a 
							href="/contact" 
							className="inline-flex items-center justify-center rounded-lg bg-[#00E58F] px-6 py-3 text-sm font-semibold text-black hover:bg-[#0cd49a] transition-colors"
						>
							Nous contacter
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}


