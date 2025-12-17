import FAQAccordion from "@/components/FAQAccordion";
import { HelpCircle, Sparkles } from "lucide-react";

const faqs = [
	{ question: "What is IPTV?", answer: "	 IPTV (Internet Protocol Television) is a system that delivers television content through the internet protocol instead of satellite or cable. With IPTV, users can stream live TV, movies, and series on smart TVs, PCs, or smartphones.It offers advanced features like Video on Demand (VOD), catch-up TV, and live streaming. Unlike traditional TV, IPTV provides flexibility and interactivity for viewers. Today, IPTV is widely used for entertainment, hotels, and corporate services.	" },
	{ question: "Which devices are supported?", answer: "IPTV is supported on a wide range of devices, making it very flexible: Smart TVs (Samsung, LG, Sony, etc.) with built-in IPTV apps. Set-top boxes and streaming devices (Android TV Box, Apple TV, Amazon Fire Stick, MAG box). Computers (Windows, macOS, Linux) via web browsers or IPTV software. Mobile devices (iOS and Android smartphones/tablets) with IPTV apps. Gaming consoles (Xbox, PlayStation) that support media streaming. 👉 In short, any device with internet access and an IPTV app can support IPTV." },

	{ question: "Do you offer VOD?", answer: "✅ Yes, we offer Video on Demand (VOD). 🎬 Enjoy thousands of movies, TV shows, and series anytime.	📱 Accessible on all your devices, watch what you want, when you want." },
	{ question: "Is there 24/7 support?", answer: "✅ Yes, we offer 24/7 Customer Support. 📞 Our support team is available to assist you at any time, whether you need help with technical issues, billing questions, or any other questions you may have. You can contact us via Live Chat, Email, or WhatsApp." },
	{ question: "How fast is channel zapping?", answer: "✅ Ultra-fast zapping with CDN servers and 99.99% uptime guarantee. 🚀 Enjoy seamless streaming with minimal buffering and interruptions." },
	{ question: "Do you offer free trials?", answer: "✅ Yes, we offer a 1-Month plan available for testing. 📱 No hidden fees, instant activation." },
	{ question: "Can I use on multiple devices?", answer: "✅ Yes, we offer multi-device support. 📱 Use on Smart TV, Phone, Tablet, PC simultaneously." },
	{ question: "Is streaming secure?", answer: "✅ Yes, we offer 256-bit encryption, VPN compatible, secure streaming with anti-blocking technology." },
	{ question: "How to install IPTV app?", answer: "✅ Easy setup - Download IPTV app, enter M3U playlist, start streaming in 2 minutes." },
	{ question: "What are the payment methods?", answer: "✅ We offer PayPal, Credit Card, - Secure payments with instant activation." },
];

export default function FAQSection() {
	return (
		<section id="faq" className="relative mx-auto max-w-4xl px-4 sm:px-6 py-16 ">
			{/* Decorative background elements */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
				<div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"></div>
			</div>

			{/* Header with icon and gradient */}
			<div className="text-center relative">
				<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 mb-6">
					<HelpCircle className="w-8 h-8 text-purple-400" />
				</div>
				<h2 className="text-3xl md:text-4xl font-bold text-white">
					<span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
						Frequently Asked Questions
					</span>
				</h2>
				<div className="flex items-center justify-center gap-2 mt-3 text-white/70 max-w-2xl mx-auto">
					<Sparkles className="w-4 h-4 text-yellow-400" />
					<p>Find answers to common questions about IPTV and our service</p>
					<Sparkles className="w-4 h-4 text-yellow-400" />
				</div>
			</div>

			{/* FAQ Content with enhanced styling */}
			<div className="mt-12 relative">
				<div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5 rounded-2xl"></div>
				<div className="relative">
					<FAQAccordion faqs={faqs} />
				</div>
			</div>
		</section>
	);
}



