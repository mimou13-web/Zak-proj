import Link from "next/link";
import { Mail, MessageCircle, Globe } from "lucide-react";
import Image from "next/image";

export default function Footer() {
	return (
		<>
			{/* WhatsApp Fixed Button */}
			<div className="fixed bottom-4 right-4 z-50 xl:bottom-6 xl:right-6">
				<a
					href="https://wa.me/14178975406?text=Hello! I need help with iptvprimego service."
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Contact iptvprimego on WhatsApp"
					className="inline-flex items-center justify-center gap-3 p-3 xl:px-6 xl:py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-all duration-200 transform hover:scale-110 shadow-lg hover:shadow-xl"
				>
					<svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
						<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.87 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.87 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
					</svg>
					<span className="hidden xl:inline">WhatsApp</span>
				</a>
			</div>

			<footer className="bg-gray-900 border-t border-white/10">
				{/* Main Footer Content */}
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">

						{/* Company Information */}
						<div className="space-y-4">
							<div className="flex items-center gap-3">
								<Image
									src="/logo.png"
									alt="iptvprimego Logo"
									width={176}
									height={60}
									className="w-44 h-auto"
								/>
							</div>
							<p className="text-gray-300 text-sm leading-relaxed max-w-xs">
								<span>Take control of your entertainment and enjoy premium content from around the world. We are proud to offer the best digital streaming experience tailored for you.</span>
								<span className="block mt-4 text-emerald-400 font-semibold">+1 (417) 897-5406</span>
								<span className="block text-emerald-400 font-semibold">contact@iptvprimego.com</span>
							</p>
							<div className="flex items-center gap-3">
								<div className="h-10 w-10 rounded-full bg-gray-700 border border-white/20 flex items-center justify-center hover:bg-emerald-500/20 transition-colors">
									<Mail className="h-5 w-5 text-white" />
								</div>
								<div className="h-10 w-10 rounded-full bg-gray-700 border border-white/20 flex items-center justify-center hover:bg-emerald-500/20 transition-colors">
									<MessageCircle className="h-5 w-5 text-white" />
								</div>
								<div className="h-10 w-10 rounded-full bg-gray-700 border border-white/20 flex items-center justify-center hover:bg-emerald-500/20 transition-colors">
									<Globe className="h-5 w-5 text-white" />
								</div>
							</div>
						</div>

						{/* Quick Links - Centré */}
						<div className="space-y-4 text-center">
							<h3 className="text-white font-semibold text-lg">Quick Links</h3>
							<ul className="space-y-2">
								<li><Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">Home</Link></li>
								<li><Link href="/#services" className="text-gray-300 hover:text-white transition-colors text-sm">Our Services</Link></li>
								<li><Link href="/#pricing" className="text-gray-300 hover:text-white transition-colors text-sm">Pricing</Link></li>
								<li><Link href="/testimonials" className="text-gray-300 hover:text-white transition-colors text-sm">Feedbacks</Link></li>
								<li><Link href="/#faq" className="text-gray-300 hover:text-white transition-colors text-sm">FAQ</Link></li>
								<li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact Us</Link></li>
							</ul>
						</div>

						{/* Support - À droite */}
						<div className="space-y-4 text-center md:text-right pr-4 lg:pr-8">
							<h3 className="text-white font-semibold text-lg">Support us</h3>
							<ul className="space-y-2">
								<li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Help Center</Link></li>
								<li><Link href="/blog/articles/tutorial" className="text-gray-300 hover:text-white transition-colors text-sm">Installation Guide</Link></li>
								<li><Link href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">Applications</Link></li>
								<li><a href="https://wa.me/14178975406" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors text-sm">Live Chat</a></li>
								<li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Service Status</Link></li>
							</ul>
						</div>
					</div>
				</div>

				{/* Bottom Footer */}
				<div className="border-t border-white/10">
					<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
						<div className="flex flex-col md:flex-row items-center justify-between gap-4">
							{/* Copyright */}
							<div className="text-gray-300 text-sm">
								© 2026 iptvprimego. All rights reserved.
							</div>

							{/* Legal Links */}
							<div className="flex flex-wrap items-center gap-6 text-gray-300 text-sm justify-center md:justify-start">
								<Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
								<Link href="/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link>
								<Link href="/dmca" className="hover:text-white transition-colors">DMCA</Link>
								<Link href="/refound" className="hover:text-white transition-colors">Refund Policy</Link>
							</div>

							{/* Payment Methods */}
							<div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
								<Image src="/footerimage/visa.webp" alt="VISA" width={50} height={30} className="h-6 md:h-8 w-auto object-contain opacity-90 grayscale hover:grayscale-0 hover:opacity-100 transition" />
								<Image src="/footerimage/mastercard-og-image.png" alt="Mastercard" width={50} height={30} className="h-6 md:h-8 w-auto object-contain opacity-90 grayscale hover:grayscale-0 hover:opacity-100 transition" />
								<Image src="/footerimage/stripe.png" alt="Stripe" width={50} height={30} className="h-6 md:h-8 w-auto object-contain opacity-90 grayscale hover:grayscale-0 hover:opacity-100 transition" />
								<Image src="/footerimage/PayPal.png" alt="PayPal" width={50} height={30} className="h-6 md:h-8 w-auto object-contain opacity-90 grayscale hover:grayscale-0 hover:opacity-100 transition" />
								<Image src="/footerimage/Gplay.png" alt="Google Play" width={50} height={30} className="h-6 md:h-8 w-auto object-contain opacity-90 grayscale hover:grayscale-0 hover:opacity-100 transition" />
							</div>

							{/* Security Badge */}
							<div className="flex items-center gap-2 text-gray-300 text-sm">
								<span className="text-lg">🔒</span>
								<span>Secure &amp; Legal Service</span>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</>
	);
}
