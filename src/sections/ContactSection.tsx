"use client";

import { Mail, Send } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: ""
	});
	
	const [errors, setErrors] = useState({
		name: "",
		email: "",
		message: ""
	});
	
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitSuccess, setSubmitSuccess] = useState(false);

	const validateForm = () => {
		const newErrors = {
			name: "",
			email: "",
			message: ""
		};
		
		if (!formData.name.trim()) {
			newErrors.name = "Please enter your name";
		}
		
		if (!formData.email.trim()) {
			newErrors.email = "Please enter your email address";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Please enter a valid email address";
		}
		
		if (!formData.message.trim()) {
			newErrors.message = "Please enter your message";
		}
		
		setErrors(newErrors);
		return !Object.values(newErrors).some(error => error !== "");
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		
		if (!validateForm()) {
			return;
		}
		
		setIsSubmitting(true);
		
		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...formData, website: "" }),
			});
			const result = await response.json();
			
			if (!response.ok) {
				throw new Error(result.error || "Unable to send your message.");
			}
			
			setSubmitSuccess(true);
			setFormData({ name: "", email: "", message: "" });
			setErrors({ name: "", email: "", message: "" });
			setTimeout(() => setSubmitSuccess(false), 3000);
		} catch (error) {
			setErrors({
				name: "",
				email: "",
				message: error instanceof Error ? error.message : "Unable to send your message.",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleInputChange = (field: string, value: string) => {
		setFormData(prev => ({ ...prev, [field]: value }));
		// Clear error when user starts typing
		if (errors[field as keyof typeof errors]) {
			setErrors(prev => ({ ...prev, [field]: "" }));
		}
	};

	return (
		<section id="contact" className="mx-auto max-w-4xl px-4 sm:px-6 py-16">
			<h2 className="text-3xl md:text-4xl font-bold text-white text-center">Contact Us</h2>
			<p className="text-center text-emerald-400 font-semibold mt-2">contact@iptvprimego.com</p>
			<p className="mt-3 text-center text-white/70 max-w-2xl mx-auto">
				Have questions? Send us a message and we will get back to you as soon as possible.
			</p>
			
			{submitSuccess && (
				<div className="mt-6 mx-auto max-w-md rounded-lg bg-green-500/20 border border-green-500/30 p-4 text-center">
					<p className="text-green-400 font-medium">Message sent successfully! We&apos;ll get back to you soon.</p>
				</div>
			)}
			
			<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
				<form onSubmit={handleSubmit} className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6 space-y-4">
					<div>
						<label className="block text-sm font-medium text-white/90 mb-2">Full Name *</label>
						<input 
							type="text"
							value={formData.name}
							onChange={(e) => handleInputChange("name", e.target.value)}
							className={`mt-1 w-full rounded-md px-3 py-2 outline-none transition-all ${
								errors.name 
									? "bg-red-500/10 text-white ring-2 ring-red-500/50 placeholder-red-300/50" 
									: "bg-white/10 text-white placeholder-white/50 ring-1 ring-white/15 focus:ring-white/30"
							}`} 
							placeholder="Enter your full name"
						/>
						{errors.name && (
							<p className="mt-1 text-sm text-red-400 flex items-center gap-1">
								<span>⚠</span> {errors.name}
							</p>
						)}
					</div>
					
					<div>
						<label className="block text-sm font-medium text-white/90 mb-2">Email Address *</label>
						<input 
							type="email" 
							value={formData.email}
							onChange={(e) => handleInputChange("email", e.target.value)}
							className={`mt-1 w-full rounded-md px-3 py-2 outline-none transition-all ${
								errors.email 
									? "bg-red-500/10 text-white ring-2 ring-red-500/50 placeholder-red-300/50" 
									: "bg-white/10 text-white placeholder-white/50 ring-1 ring-white/15 focus:ring-white/30"
							}`} 
							placeholder="Enter your email address"
						/>
						{errors.email && (
							<p className="mt-1 text-sm text-red-400 flex items-center gap-1">
								<span>⚠</span> {errors.email}
							</p>
						)}
					</div>
					
					<div>
						<label className="block text-sm font-medium text-white/90 mb-2">Message *</label>
						<textarea 
							rows={5} 
							value={formData.message}
							onChange={(e) => handleInputChange("message", e.target.value)}
							className={`mt-1 w-full rounded-md px-3 py-2 outline-none transition-all resize-none ${
								errors.message 
									? "bg-red-500/10 text-white ring-2 ring-red-500/50 placeholder-red-300/50" 
									: "bg-white/10 text-white placeholder-white/50 ring-1 ring-white/15 focus:ring-white/30"
							}`} 
							placeholder="Tell us how we can help you..."
						/>
						{errors.message && (
							<p className="mt-1 text-sm text-red-400 flex items-center gap-1">
								<span>⚠</span> {errors.message}
							</p>
						)}
					</div>
					
					<button 
						type="submit"
						disabled={isSubmitting}
						className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00E58F] px-6 py-3 text-sm font-medium text-black hover:bg-[#0cd49a] active:bg-[#00E58F] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 w-full"
					>
						{isSubmitting ? (
							<>
								<div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
								Sending...
							</>
						) : (
							<>
								<Send className="h-4 w-4" />
								Send Message
							</>
						)}
					</button>
					
					<p className="text-xs text-white/50 text-center">
						* Required fields
					</p>
				</form>
				
				<div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-6">
					<h3 className="text-white font-semibold text-lg mb-4">Get in Touch</h3>
					<div className="space-y-4">
						<div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
							<div className="h-10 w-10 rounded-full bg-[#00E58F]/20 flex items-center justify-center">
								<Mail className="h-5 w-5 text-[#00E58F]" />
							</div>
							<div>
								<p className="text-white font-medium">Email Support</p>
								<p className="text-white/70 text-sm">contact@iptvprimego.com</p>
							</div>
						</div>
						
						<div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
							<div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
								<span className="text-green-400 text-lg">💬</span>
							</div>
							<div>
								<p className="text-white font-medium">WhatsApp</p>
								<p className="text-white/70 text-sm">+1 (417) 897-5406</p>
							</div>
						</div>
						
						<div className="mt-6 p-4 rounded-lg bg-[#00E58F]/10 border border-[#00E58F]/20">
							<p className="text-white/90 text-sm">
								<strong>Response Time:</strong> We typically respond within 1-2 hours during business hours.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}



