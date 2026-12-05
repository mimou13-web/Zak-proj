import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "DMCA Disclaimer for iptvprimego",
  description: "DMCA Disclaimer for iptvprimego",
};

export default function DMCAPage() {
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
            DMCA <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">
              Disclaimer
            </span>{" "}
            for iptvprimego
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
              At iptvprimego (www.iptvprimego.com), we fully respect and uphold the
              intellectual property rights of content owners and comply with the
              Digital Millennium Copyright Act (DMCA) and applicable international
              copyright laws.
            </p>
            <p className="mt-4">
              We take copyright protection seriously and expect all users, partners,
              and affiliates to act in accordance with relevant legal standards.
            </p>
          </section>

          {/* Section 1 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              1. No Hosting, Broadcasting, or Content Storage
            </h2>

            <p>
              iptvprimego does not host, store, transmit, or rebroadcast any video,
              audio, or multimedia content on its servers.
            </p>

            <p className="mt-4">
              We do not operate or manage streaming infrastructure, content libraries,
              or broadcasting systems.
            </p>

            <p className="mt-4">
              Our platform functions solely as a digital marketing, reseller, and
              informational portal, enabling users to discover and purchase digital
              subscriptions provided by verified third-party vendors.
            </p>

            <p className="mt-4">
              All trademarks, logos, and referenced content belong to their respective
              owners and are used strictly for informational and descriptive purposes.
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              2. Purpose and Nature of Our Platform
            </h2>

            <p>
              All information available on www.iptvprimego.com is provided for:
            </p>

            <p className="mt-4">
              Educational and informational purposes, including device setup
              tutorials, streaming guidance, and general service comparisons.
            </p>

            <p className="mt-4">
              Commercial transparency regarding reseller and affiliate partnerships.
            </p>

            <p className="mt-4">
              User support and technical guidance to help visitors understand digital
              streaming technologies and compatible devices.
            </p>

            <p className="mt-4">
              We do not promote, distribute, or advertise access to copyrighted
              channels, programs, or live broadcasts. No content on this website
              implies ownership or licensing rights over third-party media.
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              3. Third-Party Content and Provider Responsibility
            </h2>

            <p>
              All digital services referenced on our website are operated by
              independent third-party providers.
            </p>

            <p className="mt-4">
              As a reseller and marketing intermediary, iptvprimego:
            </p>

            <p className="mt-4">
              Does not control the programming or distribution of third-party services.
            </p>

            <p className="mt-4">
              Is not responsible for specific content made available by external providers.
            </p>

            <p className="mt-4">
              Operates in compliance with global digital service regulations.
            </p>

            <p className="mt-4">
              Users are responsible for ensuring their use of digital services complies
              with local copyright laws and regulations.
            </p>

            <p className="mt-4">
              If you are a copyright holder and believe your content is being
              unlawfully distributed through a referenced provider, we recommend
              contacting that provider directly.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              4. Notification of Claimed Copyright Infringement (DMCA Notices)
            </h2>

            <p>
              If you are a copyright owner or authorized representative and believe
              that material accessible via our website infringes your rights, please
              submit a formal DMCA notice including:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Your full legal name, company, and contact details.</li>
              <li>Clear identification of the copyrighted work.</li>
              <li>The exact URL(s) where the alleged infringement appears.</li>
              <li>A good-faith statement that the use is unauthorized.</li>
              <li>A statement under penalty of perjury that the notice is accurate.</li>
              <li>Your physical or electronic signature.</li>
            </ul>

            <p className="mt-6">Please send all DMCA notices to:</p>

            <p className="mt-2 text-[#00C2FF] font-semibold">
              📧 Email: support@iptvprimego.com
            </p>

            <p className="mt-4">
              Upon receiving a valid notice, we will promptly review and take
              appropriate action.
            </p>
          </section>

          {/* Section 5 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              5. Counter-Notification Process
            </h2>

            <p>
              If you believe a DMCA notice was submitted in error, you may file a
              counter-notification in accordance with DMCA procedures.
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Your name, address, and contact information.</li>
              <li>Identification of the removed material.</li>
              <li>A statement under penalty of perjury that removal was a mistake.</li>
              <li>Consent to legal jurisdiction.</li>
              <li>Your physical or electronic signature.</li>
            </ul>

            <p className="mt-4">
              Upon receipt of a valid counter-notice, iptvprimego may restore the
              removed material unless legal action is initiated by the complainant.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              6. Legal Jurisdiction and Compliance
            </h2>

            <p>
              This disclaimer is governed by United States law and international
              copyright conventions.
            </p>

            <p className="mt-4">
              We cooperate with legitimate copyright claims while reserving the
              right to challenge abusive or fraudulent notices.
            </p>
          </section>

          {/* Section 7 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              7. Limitation of Liability
            </h2>

            <p>
              iptvprimego is not liable for any damages or legal claims resulting from
              third-party services referenced on our platform.
            </p>

            <p className="mt-4">
              Users assume full responsibility for their purchasing and viewing
              decisions and must comply with local laws.
            </p>
          </section>

          {/* Section 8 */}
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
