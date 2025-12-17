import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms of Use – IPTV PrimeGo",
  description: "Terms of Use for IPTV PrimeGo",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-900 pt-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16">

        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#00E58F] hover:text-[#0cd49a] mb-10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">
              Use
            </span>{" "}
            – IPTV PrimeGo
          </h1>
          <p className="text-white/60 text-sm">
            Last Updated: October 12, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-white/80 leading-relaxed">

          {/* Intro */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <p>
              Please read these Terms of Use carefully before accessing or using our
              website and services.
            </p>
          </section>

          {/* 1 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to IPTV PrimeGo (“we”, “us”, or “our”). By accessing or using
              our website https://iptvprimego.com (the “Site”) and any related
              services (collectively, the “Services”), you agree to comply with and
              be bound by these Terms of Use.
            </p>
            <p className="mt-4">
              If you do not agree to these Terms, you must immediately stop using
              our Services.
            </p>
          </section>

          {/* 2 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              2. Eligibility and Account Registration
            </h2>

            <p className="font-semibold text-white mb-2">Eligibility</p>
            <p>To access or use our Services, you must:</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Be at least 18 years of age; and</li>
              <li>
                Have the legal capacity to enter into a binding agreement under
                applicable law.
              </li>
            </ul>

            <p className="mt-4">
              By creating an account or using our Services, you confirm that you
              meet these requirements.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">Account Information</p>
            <p>
              When registering, you must provide accurate, current, and complete
              information. You are solely responsible for:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Maintaining the confidentiality of your login credentials;</li>
              <li>Restricting access to your account; and</li>
              <li>Any activities conducted under your account.</li>
            </ul>

            <p className="mt-4">
              If you suspect unauthorized use of your account, you must notify us
              immediately at support@iptvprimego.com.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">
              Right to Refuse or Suspend Accounts
            </p>
            <p>
              We reserve the right to refuse registration, suspend, or terminate
              accounts at our discretion, particularly in cases of fraud, policy
              violations, or unlawful activity.
            </p>
          </section>

          {/* 3 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              3. Services Provided
            </h2>

            <p>
              IPTV PrimeGo operates as a reseller and informational platform. We do
              not host, broadcast, or store any media content.
            </p>

            <p className="mt-4">Our website provides:</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                Access to reseller plans and subscription information for IPTV
                services provided by verified third-party vendors.
              </li>
              <li>
                Educational resources such as setup guides, device compatibility
                articles, and support instructions.
              </li>
              <li>Customer support for account and billing inquiries.</li>
            </ul>

            <p className="mt-4">
              All IPTV content accessible through linked services or third-party
              providers remains the responsibility of those independent service
              operators.
            </p>
          </section>

          {/* 4 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              4. Billing and Payments
            </h2>

            <p className="font-semibold text-white mb-2">Subscription Fees</p>
            <p>
              By subscribing through IPTVPrimeGo.com, you agree to pay all
              applicable fees associated with your selected plan.
            </p>

            <p className="mt-4">
              Pricing details are available on our Site and may be updated
              periodically.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">Payment Methods</p>
            <p>
              We accept various payment options, including credit/debit cards,
              PayPal, and other available methods as listed on our checkout page.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">
              Non-Refundable Policy
            </p>
            <p>
              All sales and subscriptions are final and non-refundable, except in
              cases where required by law or explicitly stated otherwise.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">Payment Failures</p>
            <p>
              If your payment method fails or your transaction is declined, we
              reserve the right to suspend or cancel your subscription until
              payment is successfully completed.
            </p>
          </section>

          {/* 5 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              5. Intellectual Property and Content
            </h2>

            <p className="font-semibold text-white mb-2">Content Ownership</p>
            <p>
              All text, graphics, logos, and materials displayed on
              IPTVPrimeGo.com are owned by IPTV PrimeGo or its licensors, unless
              stated otherwise.
            </p>

            <p className="mt-4">
              We do not claim ownership or affiliation with any channels, programs,
              or media distributed by third-party providers.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">Third-Party Rights</p>
            <p>
              Content available through external IPTV providers may be protected
              by copyright and other intellectual property rights.
            </p>

            <p className="mt-4">
              You agree not to copy, record, redistribute, or use such content for
              commercial purposes.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">Content Removal</p>
            <p>
              We reserve the right to remove or restrict access to any material
              that may infringe third-party rights or violate applicable laws.
            </p>
          </section>

          {/* 6 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              6. Service Availability and Modifications
            </h2>

            <p>
              We strive to maintain continuous and secure access to our Site and
              Services. However:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>We do not guarantee uninterrupted or error-free operation;</li>
              <li>
                Services may be temporarily unavailable due to maintenance,
                technical issues, or external disruptions; and
              </li>
              <li>
                We reserve the right to modify, update, or discontinue any portion
                of our Services without prior notice.
              </li>
            </ul>

            <p className="mt-4">
              We shall not be liable for any downtime, data loss, or service
              interruptions beyond our control.
            </p>
          </section>

          {/* 7 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              7. Disclaimer of Warranties
            </h2>

            <p>
              Our Services are provided on an “as is” and “as available” basis.
            </p>

            <p className="mt-4">
              IPTV PrimeGo makes no warranties or representations, express or
              implied.
            </p>

            <p className="mt-4">
              You acknowledge and agree that your use of our Services is entirely
              at your own risk.
            </p>
          </section>

          {/* 8 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              8. Limitation of Liability
            </h2>

            <p>
              To the maximum extent permitted by law, IPTV PrimeGo shall not be
              liable for any damages or losses resulting from your use of our
              Services.
            </p>
          </section>

          {/* 9 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              9. Indemnification
            </h2>

            <p>
              You agree to indemnify and hold harmless IPTV PrimeGo from any
              claims arising out of your use of our Services.
            </p>
          </section>

          {/* 10 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              10. Termination
            </h2>

            <p className="font-semibold text-white mb-2">By the User</p>
            <p>
              You may terminate your account or subscription at any time by
              contacting us through our Site.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">By IPTV PrimeGo</p>
            <p>
              We reserve the right to terminate or suspend your access to our
              Services at any time.
            </p>

            <p className="font-semibold text-white mt-6 mb-2">
              Effect of Termination
            </p>
            <p>
              Upon termination, your access to our Services will cease
              immediately.
            </p>
          </section>

          {/* 13 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              13. Contact Information
            </h2>

            <p className="text-[#00C2FF] font-semibold">
              📧 Email: contact@iptvprimego.com
            </p>
            <p className="mt-2 text-[#00C2FF]">
              🌐 Website: https://iptvprimego.com
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
