import FAQAccordion from "@/components/FAQAccordion";
import { HelpCircle, Sparkles } from "lucide-react";

const faqs = [
	{ question: "What is this service?", answer: "	 Our platform is a digital streaming system that delivers content through the internet protocol. Users can stream live content, movies, and series on smart TVs, PCs, or smartphones. It offers advanced features like Video on Demand (VOD), catch-up, and live streaming. Unlike traditional TV, it provides flexibility and interactivity for viewers.	" },
	{ question: "Which devices are supported?", answer: "This type of online television service is compatible with a wide range of devices, making it very flexible: Smart TVs (Samsung, LG, Sony, etc.) with built-in streaming applications, multimedia boxes and connected players (Android TV Box, Apple TV, Amazon Fire Stick, dedicated media boxes), computers (Windows, macOS, Linux) via web browsers or media player software, smartphones and tablets (iOS and Android) using streaming applications, and gaming consoles (Xbox, PlayStation) that support video streaming. In short, any device connected to the internet and capable of installing a streaming application can work with this service." },

	{ question: "Do you provide on-demand video content?", answer: "Lightning-fast channel switching powered by optimized servers with 99.99% service reliability. 🚀 Enjoy smooth playback with minimal loading time and fewer interruptions."},
	{ question: "Is there 24/7 support?", answer: "Yes, we provide 24/7 customer assistance. 📞 Our support team is available around the clock to help you with technical issues, billing inquiries, or any other questions. You can reach us via Live Chat, Email, or WhatsApp." },
	{ question: "How fast is channel switching?", answer: "Very fast switching powered by optimized CDN servers with 99.99% service reliability. 🚀 Enjoy smooth streaming with minimal loading time and fewer interruptions." },
	{ question: "Do you offer free trials?", answer: "Yes, we provide a 1-month package available for testing. 📱 No extra charges, instant activation." },
	{ question: "Can I use on multiple devices?", answer: "Yes, we support multi-device usage. 📱 You can use the service on Smart TV, smartphone, tablet, and PC at the same time." },
	{ question: "Is streaming secure?", answer: "Yes, we use 256-bit encryption and support VPNs to ensure safe and protected streaming with advanced anti-blocking measures." },
	{ question: "How to install the streaming app?", answer: "Simple setup — download the media app, add your playlist link, and start watching within minutes." },
	{ question: "What are the payment methods?", answer: "We accept PayPal and Credit Cards — secure payments with instant activation." },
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
					<p>Find answers to common questions about Streaming and our service</p>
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



