import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo/config";
import {
  Building2,
  ShieldCheck,
  Calculator,
  FileText,
  Globe,
  Sparkles,
  ArrowRight,
  Mail,
  BookOpen,
  Layers,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About QuoteCraft – Our Mission, Technology & Team | QuoteCraft",
  description:
    "Learn about QuoteCraft by NestMate Group: our mission to make professional business quotations, accurate GST/VAT calculations, and PDF generation free and accessible for everyone.",
  openGraph: {
    title: "About QuoteCraft & NestMate Group",
    description:
      "Discover how QuoteCraft empowers freelancers, contractors, and enterprises with fast, privacy-first commercial quotation software.",
    url: `${SITE_CONFIG.domain}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "About Us", item: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">About Us</span>
        </nav>

        {/* Header */}
        <header className="mb-12 border-b border-slate-200 pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200">
            <Building2 className="h-3.5 w-3.5" />
            Powered by NestMate Group
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            About QuoteCraft
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-3xl">
            QuoteCraft is a modern, browser-based quotation builder and commercial document designer
            developed under the NestMate Group digital tools ecosystem (nestmategroup.online). Our mission
            is straightforward: give freelancers, contractors, agencies, and small-to-medium enterprises
            instant access to publication-grade quotation software without paywalls, forced account sign-ups,
            or watermarked exports.
          </p>
        </header>

        {/* Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Privacy-First Architecture</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Commercial pricing, client contact lists, and negotiated discount structures are sensitive
              business assets. QuoteCraft executes calculations and PDF assembly locally inside your
              browser, keeping your drafts, company profiles, and customer records under your direct control.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Calculator className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Arbitrary-Precision Math</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standard browser JavaScript floating-point math can introduce cent-level rounding errors when
              multiplying quantities, applying trade discounts, and splitting GST or VAT taxes. QuoteCraft
              uses Decimal.js arithmetic to keep every subtotal, tax line, and grand total audit-accurate.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Globe className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Built for Global Commerce</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              From Indian GST-compliant proposals with Lakhs/Crores amount-in-words formatting to US Letter,
              European VAT, and Middle East GCC AED/SAR bids, QuoteCraft adapts seamlessly to regional paper
              sizes, ISO 4217 currencies, and commercial conventions.
            </p>
          </div>
        </section>

        {/* Detailed Editorial Sections */}
        <div className="space-y-8 text-sm text-slate-700 leading-relaxed mb-12">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Why We Built QuoteCraft</h2>
            <p className="mb-4">
              Small business owners and independent consultants often spend hours fighting broken spreadsheet
              formulas or struggling with generic word processors just to format a clean two-page price
              proposal. Many online invoicing tools advertise as free, only to block PDF downloads behind a
              subscription wall or stamp distracting watermarks across the client-facing document.
            </p>
            <p>
              We designed QuoteCraft to solve that workflow bottleneck. By combining a structured form editor,
              a visual layout customizer, reusable customer and item catalogs, and a high-resolution multi-page
              PDF generator into one lightweight web app, professionals can go from an initial client inquiry
              to a signed, professionally branded commercial proposal in under three minutes.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Editorial &amp; Template Quality Standards
            </h2>
            <p className="mb-4">
              Beyond software engineering, QuoteCraft maintains an educational library of business quoting
              guides and 14+ industry-specific templates covering construction contracting, IT infrastructure,
              software sprints, interior design FF&amp;E, wholesale distribution, and management consulting.
            </p>
            <p>
              Every template structure and guide article is reviewed against real-world commercial best
              practices—ensuring proper separation between estimates, binding quotations, and tax invoices,
              clear validity windows, transparent tax-exclusive versus tax-inclusive pricing disclosures,
              and enforceable terms and conditions.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Who Operates QuoteCraft?</h2>
            <p className="mb-4">
              QuoteCraft is operated and maintained by <strong>NestMate Group</strong>. We build practical,
              accessible web utilities and productivity software that simplify day-to-day operations for
              entrepreneurs, agencies, and global teams.
            </p>
            <p>
              We actively listen to user feedback to expand currency presets, refine PDF pagination edge
              cases, and publish new industry templates. If you have questions, suggestions, or partnership
              inquiries, you can reach our team directly at{" "}
              <a
                href="mailto:nestmategroup@gmail.com"
                className="text-blue-600 font-semibold underline hover:text-blue-800"
              >
                nestmategroup@gmail.com
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-blue-600 font-semibold underline hover:text-blue-800">
                Contact &amp; Support page
              </Link>
              .
            </p>
          </section>
        </div>

        {/* Helpful Resources CTA */}
        <div className="rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold">Start Creating Better Business Proposals</h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
              Explore our curated industry templates, read step-by-step commercial quoting guides, or open
              the editor to generate your next client-ready PDF quotation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/templates"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700 transition"
            >
              <Layers className="h-4 w-4" />
              <span>Browse Templates</span>
            </Link>
            <Link
              href="/editor"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-700 transition"
            >
              <span>Open Quotation Editor</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
