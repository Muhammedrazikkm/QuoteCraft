import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateFaqSchema, generateBreadcrumbSchema } from "@/lib/seo/config";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Download,
  Sparkles,
  CheckCircle2,
  BookOpen,
  FileText,
  Calculator,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Free Quotation Maker Online – Create PDF Quotes Without Login | QuoteCraft",
  description:
    "Free online quotation maker. Design professional business quotations, calculate GST/VAT taxes and discounts automatically, and export multi-page PDFs with zero account sign-up.",
  openGraph: {
    title: "Free Online Quotation Maker | QuoteCraft",
    description:
      "Create professional business quotations for free with step-by-step templates, tax calculation tips, and instant PDF downloads.",
    url: `${SITE_CONFIG.domain}/free-quotation-maker`,
  },
};

const faqs = [
  {
    question: "Is QuoteCraft really 100% free?",
    answer:
      "Yes, QuoteCraft is completely free to use. There are no paywalls, hidden subscription charges, daily quote caps, or watermarked PDF downloads.",
  },
  {
    question: "Do I need to sign up or create an account?",
    answer:
      "No. You can immediately open the editor, enter your company details, customize line items, and download the PDF without signing up or providing an email address.",
  },
  {
    question: "Can I download quotes in PDF format?",
    answer:
      "Yes. You can export high-resolution, multi-page PDF quotations with corporate logos, bank remittance details, verification QR codes, and authorized signature blocks.",
  },
  {
    question: "What is the difference between a quotation and an invoice?",
    answer:
      "A quotation is a pre-sale fixed-price offer sent before work begins, whereas an invoice is issued after work or milestones are delivered to formally collect payment and record tax liability.",
  },
  {
    question: "How do I calculate GST, VAT, or Sales Tax accurately on a quote?",
    answer:
      "In the editor, assign each line item its exact tax rate and choose either Tax Exclusive (tax added on top of discounted subtotals) or Tax Inclusive (tax extracted from gross pricing). Decimal.js arithmetic prevents rounding errors.",
  },
  {
    question: "Where are my saved quotations and client profiles stored?",
    answer:
      "All drafts, company branding profiles, customer addresses, and reusable catalog items remain stored locally inside your own browser workspace for speed, offline access, and confidentiality.",
  },
];

export default function FreeQuotationMakerPage() {
  const faqSchema = generateFaqSchema(faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Free Quotation Maker", item: "/free-quotation-maker" },
  ]);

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

      <div className="w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        {/* Hero */}
        <header className="text-left max-w-3xl">
          <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">Free Quotation Maker</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-4 border border-blue-200">
            <Sparkles className="h-3.5 w-3.5" />
            100% Free • No Subscription • No Login
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Free Online Quotation Maker
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Create, customize, and download client-ready business quotations in under 3 minutes. Equipped
            with multi-currency Decimal.js math, automated GST/VAT calculations, 14+ industry templates,
            and high-resolution multi-page PDF generation—without mandatory account registration.
          </p>

          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition active:scale-95"
            >
              <span>Create Free Quotation Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>Explore 14+ Templates</span>
            </Link>
          </div>
        </header>

        {/* Core Value Props */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Zero Sign-Up Required</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Start creating commercial quotations immediately. We respect your time and business privacy—no
              passwords, credit cards, or email verification hurdles standing between you and your client
              proposal.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Zap className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Automated Precision Math</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Powered by arbitrary-precision Decimal.js arithmetic to eliminate spreadsheet rounding flaws.
              Effortlessly handles line-item discounts, overall document rebates, GST/VAT breakdowns, and
              mobilization deposits.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <Download className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Instant Multi-Page PDF</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generate publication-grade PDF proposals on A4, US Letter, or A5 paper with clean table page
              breaks, digital verification QR codes, authorized signatures, and corporate stamps.
            </p>
          </div>
        </section>

        {/* Step-by-Step Guide */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Complete Walkthrough
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              How to Create a Winning Quotation Step by Step
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
              Sending a well-structured quotation within 24 hours of a client inquiry significantly boosts
              approval rates. Follow these five practical steps inside our free online quotation maker to
              deliver clear, legally sound proposals every time:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: "01",
                title: "Set Quote Identifiers",
                body: "Assign a unique sequential number (e.g., QT-2026-001), issue date, currency, and a strict 14-to-30-day validity expiry date.",
              },
              {
                num: "02",
                title: "Brand Your Header",
                body: "Upload your transparent PNG or SVG company logo alongside registered address, email, phone, and tax ID (GSTIN, VAT, or EIN).",
              },
              {
                num: "03",
                title: "Add Client Coordinates",
                body: "Enter your buyer's contact person, entity name, billing address, and optional PO reference or shipping site address.",
              },
              {
                num: "04",
                title: "Itemize Scope & Taxes",
                body: "Break work into phase groups, list units and rates, apply line discounts, and verify tax-inclusive vs. tax-exclusive calculations.",
              },
              {
                num: "05",
                title: "Attach Terms & Export",
                body: "Specify deposit milestones, revision limits, and warranty clauses, then preview live and export an audit-ready PDF.",
              },
            ].map((step) => (
              <div key={step.num} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <span className="font-mono text-xs font-bold text-blue-600 block mb-1.5">
                  STEP {step.num}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tax Tips + Quotation vs Invoice Comparison */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-blue-600" />
              <span>GST, VAT &amp; Tax Calculation Best Practices</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Incorrect tax math on a price proposal either erodes your profit margin if you absorb the
              shortfall or delays procurement approval when a buyer&apos;s finance team rejects the document.
            </p>
            <ul className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Tax-Exclusive vs. Tax-Inclusive:</strong> Most B2B
                  quotations quote net prices exclusive of tax, adding GST or VAT cleanly at the summary block.
                  Retail and B2C quotes frequently quote tax-inclusive totals and back-calculate the embedded
                  tax component.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Discount Ordering Rule:</strong> Always subtract
                  negotiated line-item discounts prior to applying tax percentages. Tax authorities in India
                  (GST), the UK/EU (VAT), and North America calculate indirect tax on the discounted net
                  transaction value.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Currency &amp; Words Verification:</strong> Displaying the
                  grand total both numerically and in formal prose (Million/Billion or Indian Lakhs/Crores)
                  eliminates ambiguity on high-value enterprise purchase orders.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              <span>Quotation vs. Estimate vs. Invoice</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sending the wrong document label can accidentally create unintended tax liabilities or price
              guarantees. Keep your workflow organized:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Document</th>
                    <th className="py-2 pr-3 font-semibold">When Sent</th>
                    <th className="py-2 font-semibold">Price Commitment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-3 font-bold text-slate-900">Estimate</td>
                    <td className="py-2.5 pr-3">Initial discovery</td>
                    <td className="py-2.5">Approximate ballpark (+/- 15%)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-bold text-blue-700">Quotation</td>
                    <td className="py-2.5 pr-3">Before work starts</td>
                    <td className="py-2.5">Fixed price once signed within validity</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-bold text-slate-900">Invoice</td>
                    <td className="py-2.5 pr-3">Upon milestone / delivery</td>
                    <td className="py-2.5">Legally enforceable demand for payment</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Need deeper legal context? Read our dedicated{" "}
              <Link href="/guides/quotation-vs-invoice" className="text-blue-600 underline font-medium">
                Quotation vs. Invoice guide
              </Link>{" "}
              or{" "}
              <Link href="/guides/quotation-vs-estimate" className="text-blue-600 underline font-medium">
                Quotation vs. Estimate comparison
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Real-World Industry Examples */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Practical Industry Examples
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              How Different Professionals Structure Free Quotations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">Freelance Designers &amp; Agencies</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Group deliverables into Phase 1 (Discovery &amp; Wireframes) and Phase 2 (Production UI),
                state an explicit 2-round revision allowance, and require a 50% upfront mobilization deposit
                before kickoff.
              </p>
              <Link
                href="/templates/freelance"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 pt-1"
              >
                <span>View Freelance Template</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">Construction &amp; Civil Contractors</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Separate raw materials (concrete, steel, fixtures) from skilled labor hours and equipment
                hire using a Bill of Quantities format, with a 14-day validity clause to guard against
                commodity price swings.
              </p>
              <Link
                href="/templates/construction"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 pt-1"
              >
                <span>View Construction Template</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">IT Services &amp; Wholesale Suppliers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Toggle SKU columns and unit measurements (cartons, seats, months) to combine one-time setup
                fees alongside recurring annual maintenance or tiered bulk volume discounts cleanly.
              </p>
              <Link
                href="/templates/it-services"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 pt-1"
              >
                <span>View IT Services Template</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Resources */}
        <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <BookOpen className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Learn Commercial Quoting Best Practices
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Explore our complete guide library on terms &amp; conditions, numbering, and GST math.
              </p>
            </div>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-300 transition shrink-0"
          >
            <span>Browse Guides</span>
            <ArrowRight className="h-3.5 w-3.5 text-blue-600" />
          </Link>
        </section>
      </div>
    </>
  );
}
