"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonHTMLAttributes, useState } from "react";
import { Menu, X } from "lucide-react";

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
	const pathname = usePathname();
	const isActive = pathname === href;
	return (
		<Link
			href={href}
			onClick={onClick}
			className={`px-3 py-2 text-sm md:text-[15px] rounded-md transition-colors ${
				isActive
					? "text-white"
					: "text-white/70 hover:text-white"
			}`}
		>
			{label}
		</Link>
	);
}

function GreenButton(
	props: ButtonHTMLAttributes<HTMLButtonElement> & { asLink?: string }
) {
	const { asLink, className, children, ...rest } = props;
	const classes = `inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-500 active:bg-green-600 transition-colors ${className ?? ""}`;
	if (asLink) {
		return (
			<Link href={asLink} className={classes}>
				{children}
			</Link>
		);
	}
	return (
		<button className={classes} {...rest}>
			{children}
		</button>
	);
}

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	return (
		<header className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 bg-black/60 border-b border-white/10">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
				<Link href="/" className="flex items-center gap-3">
					<img src="/logo.png" alt="StreamEase Logo" className="w-44" />
				
				</Link>
				
				{/* Desktop Navigation */}
				<nav className="hidden md:flex items-center gap-1">
					<NavLink href="/#top" label="Home" />
					<NavLink href="/#services" label="Services" />
					<NavLink href="/#pricing" label="Pricing" />
					<NavLink href="/reseller" label="Reseller" />
					<NavLink href="/#testimonials" label="Feedback" />
					<NavLink href="/#blog" label="Blog" />
					<NavLink href="/#faq" label="FAQ" />
				</nav>

				<div className="flex items-center gap-3">
					{/* Desktop Order Now Button */}
					<Link href="/#pricing" className="hidden md:inline-flex items-center justify-center rounded-md bg-[#00E58F] px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-[#0cd49a] transition-colors">
						Order Now
					</Link>
					
					{/* Mobile Menu Button */}
					<button
						onClick={toggleMenu}
						className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 transition-colors"
						aria-label="Toggle menu"
					>
						{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>
			</div>

					{/* Mobile Navigation Menu */}
			{isMenuOpen && (
				<div className="md:hidden bg-black/95 border-t border-white/10">
					<nav className="px-4 py-4 space-y-2">
						<NavLink href="/#top" label="Home" onClick={closeMenu} />
						<NavLink href="/#services" label="Services" onClick={closeMenu} />
						<NavLink href="/#pricing" label="Pricing" onClick={closeMenu} />
						<NavLink href="/reseller" label="Reseller" onClick={closeMenu} />
						<NavLink href="/#testimonials" label="Feedback" onClick={closeMenu} />
						<NavLink href="/#blog" label="Blog" onClick={closeMenu} />
						<NavLink href="/#faq" label="FAQ" onClick={closeMenu} />
						<div className="pt-4">
							<Link 
								href="/#pricing" 
								onClick={closeMenu}
								className="inline-flex items-center justify-center rounded-md bg-[#00E58F] px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-[#0cd49a] transition-colors w-full"
							>
								Order Now
							</Link>
						</div>
					</nav>
				</div>
			)}
		</header>
	);
}


