import type { Metadata } from "next";
import PricingContent from "@/components/PricingContent";

export const metadata: Metadata = {
	title: "IPTV Pricing Plans | iptvprimego",
	description:
		"Compare iptvprimego streaming plans, supported devices, and included features. Channel availability varies by region.",
	alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
	return <PricingContent />;
}
