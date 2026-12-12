import Hero from "@/components/Hero";
import ServicesSection from "@/sections/ServicesSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import FAQSection from "@/sections/FAQSection";
import PricingContent from "@/components/PricingContent";
import type { Metadata } from "next";

const homeTitle = "IPTV Streaming Plans and Device Support | iptvprimego";
const homeDescription =
  "Compare iptvprimego live TV plans, supported devices, and customer support. Channel availability and programming vary by region.";

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function Home() {
  return (
    <>
      <div id="top">
        <Hero />
      </div>
      <ServicesSection />
      <section id="pricing">
        <PricingContent asSection />
      </section>
      <TestimonialsSection asSection />
      <FAQSection />

      {/* CTA Section - Buy Subscription Now */}
      <section id="cta-subscription" className="py-8 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 py-8 px-4 md:px-6 text-center shadow-xl">
            {/* Background decorative elements */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl" />
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
              Your journey to an unparalleled viewing experience
              <br className="hidden md:block" />
              begins here
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6 text-base">
              Enjoy with all Channels Sport Films Series and Everything you Love
            </p>

            <a
              href="#pricing"
              className="inline-block px-6 py-3 rounded-lg text-white font-bold text-base bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Buy Subscription Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
