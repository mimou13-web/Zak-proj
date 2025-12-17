import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "DMCA Disclaimer for IPTV PrimeGo",
  description: "DMCA Disclaimer for IPTV PrimeGo",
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
            for IPTV PrimeGo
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
              At IPTV PrimeGo www.iptvprimego.com, we respect and uphold the
              intellectual property rights of all content owners and comply with
              the Digital Millennium Copyright Act (DMCA) and equivalent
              international copyright standards.
            </p>
            <p className="mt-4">
              We take copyright and intellectual property protection seriously
              and expect our users, partners, and affiliates to do the same.
            </p>
          </section>

          {/* Section 1 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              1. No Hosting, Broadcasting, or Content Storage
            </h2>

            <p>
              IPTV PrimeGo does not host, store, stream, rebroadcast, or transmit
              any video, audio, or multimedia content.
            </p>

            <p className="mt-4">
              We do not operate or control IPTV infrastructure, servers, or
              content libraries.
            </p>

            <p className="mt-4">
              Our platform functions solely as a digital marketing, reseller, and
              informational portal, allowing users to discover and purchase IPTV
              subscriptions provided by verified third-party vendors.
            </p>

            <p className="mt-4">
              All trademarks, logos, and content mentioned on our website are the
              property of their respective owners and are used strictly for
              informational, nominative, and descriptive purposes only.
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              2. Purpose and Nature of Our Platform
            </h2>

            <p>
              All information and materials available on www.IPTVPrimeGo.com are provided for:
            </p>

            <p className="mt-4">
              Educational and informational purposes, such as installation tutorials,
              device setup guides, and general IPTV service comparisons.
            </p>

            <p className="mt-4">
              Commercial transparency, including reseller and affiliate partnership details.
            </p>

            <p className="mt-4">
              User support and compatibility guidance, helping visitors understand IPTV
              technology and choose appropriate devices.
            </p>

            <p className="mt-4">
              We do not promote, distribute, or advertise access to copyrighted channels,
              programs, or live events. No content displayed on this site implies any
              ownership or licensing rights over third-party media.
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              3. Third-Party Content and Provider Responsibility
            </h2>

            <p>
              All IPTV services promoted or referenced on IPTVPrimeGo.com are operated by
              independent third-party providers.
            </p>

            <p className="mt-4">
              As a reseller and marketing intermediary, IPTV PrimeGo:
            </p>

            <p className="mt-4">
              Does not control the broadcasting or programming of third-party IPTV services.
            </p>

            <p className="mt-4">
              Is not responsible for any specific content made available by those providers.
            </p>

            <p className="mt-4">
              Operates within a framework of transparency and compliance with global digital
              service laws.
            </p>

            <p className="mt-4">
              Users are fully responsible for ensuring their use of IPTV services complies
              with local copyright and digital content regulations.
            </p>

            <p className="mt-4">
              If you are a copyright holder and believe your content is being unlawfully
              distributed through a provider referenced on our website, we recommend
              contacting the original service provider directly.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              4. Notification of Claimed Copyright Infringement (DMCA Notices)
            </h2>

            <p>
              If you are a copyright owner or an authorized agent and believe that any
              material or content accessible through IPTVPrimeGo.com infringes upon your
              copyrights, please submit a formal DMCA Notice that includes the following
              details:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Your full legal name, company, and contact details (email and phone number).</li>
              <li>A clear identification of the copyrighted work claimed to have been infringed.</li>
              <li>The exact URL(s) or web pages where the allegedly infringing content appears.</li>
              <li>A good-faith statement that the use is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement under penalty of perjury that the information provided in the notice is accurate.</li>
              <li>Your physical or electronic signature.</li>
            </ul>

            <p className="mt-6">Please send all DMCA notices to:</p>

            <p className="mt-2 text-[#00C2FF] font-semibold">
              📧 Email: support@iptvprimego.com
            </p>

            <p className="mt-4">
              Once a valid notice is received, we will promptly review and, where appropriate,
              remove or restrict access to the infringing material.
            </p>
          </section>

          {/* Section 5 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              5. Counter-Notification Process
            </h2>

            <p>
              If you believe that a DMCA notice was submitted in error or that your content
              was wrongly removed, you have the right to file a Counter-Notification in
              accordance with the DMCA.
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Your name, address, and contact information.</li>
              <li>Identification of the removed material and its original location.</li>
              <li>A statement under penalty of perjury that the material was removed by mistake or misidentification.</li>
              <li>Consent to the jurisdiction of your local federal court.</li>
              <li>Your physical or electronic signature.</li>
            </ul>

            <p className="mt-4">
              Upon receipt of a valid counter-notice, IPTV PrimeGo may restore the removed
              material within 10–14 business days, unless the original complainant initiates
              legal proceedings.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              6. Legal Jurisdiction and Compliance
            </h2>

            <p>
              This DMCA Disclaimer is governed by the laws of the United States and
              international copyright conventions.
            </p>

            <p className="mt-4">
              While we cooperate with copyright holders in legitimate cases, we also reserve
              the right to challenge abusive, fraudulent, or unfounded DMCA claims that lack
              merit or proper legal basis.
            </p>
          </section>

          {/* Section 7 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              7. Limitation of Liability
            </h2>

            <p>
              IPTV PrimeGo shall not be held liable for any damages, legal actions, or claims
              resulting from third-party IPTV services promoted, mentioned, or linked on our
              platform.
            </p>

            <p className="mt-4">
              Users assume full responsibility for their purchasing and viewing decisions.
              We strongly advise all users to understand and comply with their local digital
              media laws before subscribing to any IPTV service.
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
