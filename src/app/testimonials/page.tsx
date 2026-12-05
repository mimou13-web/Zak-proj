import type { Metadata } from "next";
import TestimonialsSection from "../../sections/TestimonialsSection";

export const metadata: Metadata = {
	title: "Customer Reviews | iptvprimego",
	description: "Browse customer feedback shared with iptvprimego. Individual experiences may vary.",
	alternates: {
		canonical: "https://iptvprimego.com/testimonials",
	},
};

export default function TestimonialsPage() {
	return (
		<main className="min-h-screen">
			<TestimonialsSection />
		</main>
	);
}



