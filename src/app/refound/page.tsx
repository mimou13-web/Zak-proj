import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Refund Policy for IPTV PrimeGo",
  description: "Refund Policy for IPTV PrimeGo",
};

export default function RefundPolicyPage() {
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
            Refund{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">
              Policy
            </span>{" "}
            for IPTV PrimeGo
          </h1>
          <p className="text-white/60 text-sm">
            Last Updated: October 12, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-white/80 leading-relaxed">

          {/* Section 1 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              1. Introduction
            </h2>
            <p>
              Welcome to IPTVPrimeGo.com. We are committed to delivering a seamless
              and high-quality IPTV streaming experience. While our services are
              designed to work reliably, we understand that issues may occasionally
              arise.
            </p>
            <p className="mt-4">
              This Refund Policy explains the terms and conditions under which
              refund requests may be considered.
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              2. Non-Refundable Policy After Activation
            </h2>
            <p>
              Once your subscription has been activated and access credentials
              have been delivered, refunds are generally not provided.
            </p>
            <p className="mt-4">
              IPTVPrimeGo.com is responsible solely for activating the subscription
              for the agreed period. Upon activation, a confirmation (such as a
              screenshot of the account panel or access details) is sent via email
              as proof.
            </p>
            <p className="mt-4">
              We strongly recommend testing a trial or demo product (if available)
              before purchasing a full subscription.
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              3. Eligibility for Refund
            </h2>
            <p>Refunds are considered only under the following conditions:</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>The request is submitted within 7 days of purchase.</li>
              <li>
                A verified technical issue prevents access and could not be resolved
                by our support team within 48 hours.
              </li>
              <li>Duplicate payments for the same subscription.</li>
              <li>
                The request is submitted via support@iptvprimego.com or the website
                contact form.
              </li>
            </ul>

            <p className="mt-4">
              Refunds are not issued for dissatisfaction, change of mind, device
              incompatibility, internet issues, or third-party software problems.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              4. Refund Request Process
            </h2>

            <ol className="list-decimal pl-6 space-y-2">
              <li>Contact our support team via email or website.</li>
              <li>
                Provide your order number, purchase email, and a detailed issue
                description.
              </li>
              <li>Requests are reviewed within 2–3 business days.</li>
              <li>
                If approved, you may be asked to complete a refund form.
              </li>
              <li>
                Refunds are processed through the original payment method within
                5–10 business days.
              </li>
            </ol>
          </section>

          {/* Section 5 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              5. Exceptions
            </h2>
            <p>Refund requests will not be approved if:</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>The request is submitted after activation without proof.</li>
              <li>
                Issues are caused by ISP restrictions, internet speed, or
                unsupported devices.
              </li>
              <li>No valid evidence of a service issue is provided.</li>
              <li>The request is based on dissatisfaction or change of mind.</li>
              <li>The Terms of Use have been violated.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              6. Non-Refundable Items
            </h2>

            <ul className="list-disc pl-6 space-y-2">
              <li>Trial or demo products.</li>
              <li>Reseller or third-party subscriptions.</li>
              <li>Recurring subscription payments after activation.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              7. Policy Modifications
            </h2>
            <p>
              IPTVPrimeGo.com reserves the right to update or modify this Refund
              Policy at any time. Changes will be published on our website, and
              continued use of our services constitutes acceptance.
            </p>
          </section>

    
          {/* Section 8*/}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              9. Acceptance of Refund Policy
            </h2>
            <p>
              By purchasing a service from IPTVPrimeGo.com, you confirm that you
              have read, understood, and agreed to this Refund Policy.
            </p>
          </section>
            {/* Section 9 */}
            <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              8. Contact Information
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
