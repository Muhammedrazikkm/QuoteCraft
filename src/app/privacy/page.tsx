import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo/config";
import { Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | QuoteCraft",
  description:
    "QuoteCraft's privacy policy. Learn about commercial confidentiality, local document processing, Google AdSense and DoubleClick advertising cookies, and user privacy rights.",
  openGraph: {
    title: "Privacy Policy | QuoteCraft",
    description:
      "Learn how QuoteCraft protects your business confidentiality and discloses third-party Google AdSense and DoubleClick advertising cookies.",
    url: `${SITE_CONFIG.domain}/privacy`,
  },
};

export default function PrivacyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Privacy Policy", item: "/privacy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 border-b border-slate-200 pb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 2026 • Operated by NestMate Group (nestmategroup.online)
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Lock className="h-4 w-4 text-blue-600" />
              <span>Commercial Confidentiality</span>
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              QuoteCraft is committed to protecting the confidentiality of your commercial documents. Your
              quotations, client lists, line-item pricing, and company information remain stored locally in
              your browser under your personal control and are never uploaded to or sold by our servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Data Ownership &amp; Protection</h2>
            <p>
              You retain 100% complete ownership of all quotation data, customer contact details, item
              catalogs, and branding assets you enter into the application. We do not sell, rent, license,
              or share your commercial quotation figures with any external parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Document &amp; PDF Generation</h2>
            <p>
              When you generate and download a quotation in PDF format or send it to print, the document is
              assembled and produced directly on your computer or mobile device. Your financial figures,
              customer names, and addresses are processed locally in your browser strictly to render your
              requested document.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Data Portability</h2>
            <p>
              You have complete freedom to export backups of your workspace and download client-ready PDFs at
              any time without account registration or restrictions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              4. Google AdSense, DoubleClick Cookies &amp; Third-Party Advertising
            </h2>
            <p className="leading-relaxed mb-3">
              QuoteCraft is offered free of charge and may display advertisements served by{" "}
              <strong>Google AdSense</strong> and Google&apos;s advertising network partners. Third-party
              vendors, including Google, use cookies—such as the <strong>DoubleClick DART cookie</strong>
              —to serve ads based on a user&apos;s prior visits to this website or other websites across the
              internet.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-xs text-slate-600">
              <li>
                <strong>DoubleClick Cookie Usage:</strong> Google uses the DoubleClick cookie and
                advertising identifiers to enable it and its partners to serve personalized or
                non-personalized ads to users based on their visit to QuoteCraft
                (quotecraft.nestmategroup.online), nestmategroup.online, and other sites on the Internet.
              </li>
              <li>
                <strong>Information Collected by Ad Networks:</strong> Advertising partners may collect
                non-personally identifiable technical information (such as browser type, approximate
                region, and ad interaction metrics) via cookies and web beacons. They do{" "}
                <strong>not</strong> have access to any quotation content, client addresses, or pricing
                data saved inside your browser workspace.
              </li>
              <li>
                <strong>How to Opt Out of Personalized Advertising:</strong> Users may opt out of the use
                of the DoubleClick cookie and personalized advertising at any time by visiting{" "}
                <a
                  href="https://myadcenter.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Google My Ad Center / Ads Settings
                </a>
                . You can also opt out of third-party vendors&apos; use of cookies for personalized
                advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  www.aboutads.info/choices
                </a>
                .
              </li>
              <li>
                <strong>Google Advertising Policies:</strong> To learn more about how Google manages data in
                its advertising products, visit{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Google Advertising Privacy &amp; Terms
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Inquiries, Rights &amp; Contact</h2>
            <p>
              If you have questions regarding this Privacy Policy, third-party advertising cookies, or your
              data rights, please email us at{" "}
              <a href="mailto:nestmategroup@gmail.com" className="text-blue-600 underline font-medium">
                nestmategroup@gmail.com
              </a>
              , visit our{" "}
              <Link href="/contact" className="text-blue-600 underline">
                Contact Us page
              </Link>
              , or explore our{" "}
              <Link href="/help" className="text-blue-600 underline">
                Help Center
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
