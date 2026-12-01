import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { TemplatesBrowser } from "@/components/templates/TemplatesBrowser";
import { TEMPLATE_CATEGORIES_DATA } from "@/lib/seo/categoriesData";
import { SITE_CONFIG, generateFaqSchema, generateBreadcrumbSchema } from "@/lib/seo/config";
import { Sparkles, ArrowRight, CheckCircle2, FileText, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Free Business Quotation Templates (14+ Industry Designs) | QuoteCraft",
  description:
    "Browse 14+ professional quotation templates for corporate business, construction bids, IT services, software sprints, freelancers, interior design, and wholesale trade.",
  openGraph: {
    title: "Professional Quotation Templates Gallery | QuoteCraft",
    description:
      "Customize ready-made quotation formats with automated GST/VAT math, custom brand logos, and instant multi-page PDF export.",
    url: `${SITE_CONFIG.domain}/templates`,
  },
};

const templateFaqs = [
  {
    question: "Can I customize colors, typography, and columns in these quotation templates?",
    answer:
      "Yes. Every starter template can be customized inside QuoteCraft's Simple Form Editor or Visual Designer. You can change primary brand colors, upload your company logo, toggle SKU/tax columns, and switch fonts without losing any line-item data.",
  },
  {
    question: "Which quotation presentation style should I choose?",
    answer:
      "Use Multi-Column Tables for detailed hardware, retail, or construction Bills of Quantities; use 2-Column Schedules or Package Cards for agency retainers and creative work; and use Milestone Timelines for staged software or renovation contracts.",
  },
  {
    question: "Do these templates support GST, VAT, and multi-currency quotes?",
    answer:
      "Yes. All 14+ templates integrate with QuoteCraft's Decimal.js tax engine, supporting tax-inclusive and tax-exclusive GST/VAT rates as well as all major international ISO currencies.",
  },
  {
    question: "Can I use these templates without creating an account?",
    answer:
      "Yes. Click 'Use This Template' on any card to open the editor immediately, populate your deliverables, and export a clean, watermark-free PDF.",
  },
];

export default function TemplatesPage() {
  const faqSchema = generateFaqSchema(templateFaqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Templates", item: "/templates" },
  ]);

  const categoryLinks = Object.values(TEMPLATE_CATEGORIES_DATA);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="w-full px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Heading */}
        <header className="text-left max-w-3xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">Templates</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200">
            <Sparkles className="h-3.5 w-3.5" />
            14+ Industry-Tested Design Templates
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Professional Quotation Templates
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Select from beautifully engineered quotation designs crafted for corporate procurement,
            creative studios, technical contractors, and global commerce. Every template supports
            automated GST/VAT calculations, custom company logos, and instant PDF generation.
          </p>
        </header>

        {/* Interactive Filter & Template Cards */}
        <section>
          <TemplatesBrowser />
        </section>

        {/* Dedicated Industry Category Directory */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Specialized Playbooks
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-1">
              Explore Industry-Specific Quotation Guides &amp; Templates
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              Each industry follows distinct commercial practices—from construction retainage clauses
              to software IP transfer terms. Open a dedicated sector guide below to review required
              fields and sample line-item rates:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryLinks.map((cat) => (
              <Link
                key={cat.slug}
                href={`/templates/${cat.slug}`}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 hover:border-blue-300 hover:bg-white transition flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="font-bold text-slate-900 text-sm block">{cat.name}</span>
                  <span className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {cat.heroDescription}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 pt-1">
                  <span>View Industry Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Editorial Guide: How to Choose & Format a Quotation Template */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-600" />
              <span>How to Choose the Right Quotation Structure</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The visual structure of your quotation influences how quickly a prospect understands your
              value and approves your budget. Matching your layout to your engagement model avoids
              confusion:
            </p>
            <ul className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Multi-Column Itemized Tables:</strong> Best for
                  construction contractors, hardware resellers, and wholesale distributors quoting exact
                  quantities, SKU codes, unit rates, and per-line GST or VAT percentages.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">2-Column Schedules &amp; Package Cards:</strong> Ideal
                  for creative agencies, freelancers, and consultants selling bundled retainers or fixed
                  deliverable packages without exposing raw hourly breakdowns.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Milestone Timelines &amp; Lump Sum:</strong>{" "}
                  Designed for agile software builds, interior renovations, and turnkey advisory engagements
                  billed across clear stage gates.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              <span>Tax Compliance, Validity &amp; Quotation vs. Invoice Rules</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every commercial template should clearly distinguish pre-sale pricing offers from
              post-delivery accounting records:
            </p>
            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <p>
                <strong className="text-slate-900">1. Clear Validity Dates:</strong> Commodity prices,
                developer availability, and currency exchange rates fluctuate. Always include a 14-day or
                30-day expiry window so clients cannot enforce outdated rates months later.
              </p>
              <p>
                <strong className="text-slate-900">2. Transparent Tax Treatment:</strong> State whether unit
                prices exclude or include GST, VAT, or local sales tax, and display your registered Tax ID
                alongside itemized tax summaries to accelerate enterprise AP onboarding.
              </p>
              <p>
                <strong className="text-slate-900">3. Separate Numbering Sequences:</strong> Track quotes
                with prefixes such as <code>QT-2026-001</code> and reserve invoice prefixes like{" "}
                <code>INV-2026-001</code> strictly for accepted payment requests.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Template Gallery FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templateFaqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
