import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy – iptvprimego",
  description: "Privacy Policy for iptvprimego",
};

export default function PrivacyPolicyPage() {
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
            Privacy{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E58F] to-[#00C2FF]">
              Policy
            </span>
          </h1>
          <p className="text-white/60 text-sm">
            Effective Date: October 12, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-10 text-white/80 leading-relaxed">

          {/* Intro */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <p>
              Please read this Privacy Policy carefully before using our website
              and services. Your privacy is important to us, and we are committed
              to protecting your personal information.
            </p>
          </section>

          {/* 1 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to iptvprimego (“we”, “us”, or “our”). We value your privacy and
              are committed to protecting your personal information. This Privacy
              Policy explains how we collect, use, and safeguard your information
              when you visit https://iptvprimego.com (the “Website”) and use our
              related services (collectively, the “Services”).
            </p>
            <p className="mt-4">
              By accessing or using our Services, you agree to the data practices
              described in this Privacy Policy.
            </p>
          </section>

          {/* 2 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">2. Definitions</h2>

            <p>
              For the purposes of this Privacy Policy:
            </p>

            <p className="mt-4">
              “Personal Information” means any information that identifies,
              relates to, or can be reasonably linked to an individual, such as
              name, email address, billing details, or IP address.
            </p>

            <p className="mt-4">
              “Non-Personal Information” means data that cannot identify an
              individual directly, such as aggregated or anonymized usage data.
            </p>

            <p className="mt-4">
              “Usage Data” refers to information automatically collected from
              your device, including IP address, browser type, operating system,
              referral URLs, and pages visited.
            </p>
          </section>

          {/* 3 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              3. Information We Collect
            </h2>

            <p>We may collect the following types of information from you:</p>

            <p className="font-semibold text-white mt-6 mb-2">
              a. Personal Information You Provide Voluntarily
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Name and contact details (email address, phone number, etc.)</li>
              <li>Billing and payment information</li>
              <li>Account credentials (if applicable)</li>
              <li>Messages or inquiries you send via contact forms</li>
            </ul>

            <p className="font-semibold text-white mt-6 mb-2">
              b. Information Automatically Collected
            </p>

            <p>
              When you visit our Website, we may automatically collect technical
              and usage information, such as:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>IP address</li>
              <li>Browser and device type</li>
              <li>Pages visited and time spent</li>
              <li>Referring URLs</li>
            </ul>

            <p className="mt-4">
              We may use cookies or similar technologies to collect this data.
            </p>
          </section>

          {/* 4 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              4. Use of Collected Information
            </h2>

            <p>We use your information for the following purposes:</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>To provide, manage, and improve our Services.</li>
              <li>To personalize your user experience and recommend relevant content.</li>
              <li>To process payments and manage your account.</li>
              <li>
                To communicate with you regarding your subscription, orders, or
                inquiries.
              </li>
              <li>
                To comply with applicable laws and respond to lawful requests.
              </li>
              <li>
                To protect against fraudulent, abusive, or illegal activities.
              </li>
            </ul>

            <p className="mt-4">
              We do not sell or rent your personal information to third parties.
            </p>
          </section>

          {/* 5 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              5. Cookies and Tracking Technologies
            </h2>

            <p>Our Website uses cookies to enhance your experience.</p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Keep you logged in securely</li>
              <li>Remember your preferences</li>
              <li>Analyze how you use our Website</li>
            </ul>

            <p className="mt-4">
              You can choose to disable cookies in your browser settings.
              However, this may limit certain functionalities of our Services.
            </p>
          </section>

          {/* 6 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              6. Disclosure of Information
            </h2>

            <p>
              We may disclose your information to third parties in the following
              cases:
            </p>

            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>
                To payment processors and hosting providers assisting in
                delivering our Services.
              </li>
              <li>
                To comply with a legal obligation, law enforcement request, or
                court order.
              </li>
              <li>To protect our rights, users, or property.</li>
              <li>
                In connection with a business transaction such as a merger or
                sale.
              </li>
            </ul>

            <p className="mt-4">
              We only share the minimum amount of data necessary to perform these
              functions.
            </p>
          </section>

          {/* 7 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">7. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your
              information from unauthorized access, alteration, disclosure, or
              destruction.
            </p>
          </section>

          {/* 8 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">8. Data Retention</h2>
            <p>
              We retain your information only as long as necessary to fulfill the
              purposes outlined in this Privacy Policy.
            </p>
          </section>

          {/* 9 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">9. Your Rights</h2>
            <p>
              Depending on your jurisdiction, you may have rights regarding your
              personal data. You may exercise these rights by contacting us at
              support@iptvprimego.com.
            </p>
          </section>

          {/* 14 */}
          <section className="bg-white/5 ring-1 ring-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">14. Contact Us</h2>
            <p className="font-semibold text-[#00E58F]">
              iptvprimego
            </p>
            <p className="mt-2 text-[#00C2FF]">Email: contact@iptvprimego.com</p>
            <p className="mt-2 text-[#00C2FF]">Website: https://iptvprimego.com</p>
          </section>

        </div>
      </div>
    </div>
  );
}
