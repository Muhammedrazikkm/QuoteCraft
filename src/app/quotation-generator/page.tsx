import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateFaqSchema, generateBreadcrumbSchema } from "@/lib/seo/config";
import {
  ArrowRight,
  Calculator,
  HelpCircle,
  CheckCircle2,
  FileText,
  Layers,
  DollarSign,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Online Quotation Generator – Automated Pricing & Tax Engine | QuoteCraft",
  description:
    "Generate business quotations and commercial estimates with automated Decimal.js formulas. Supports multiple currencies, GST/VAT tax modes, item groups, and instant PDF download.",
  openGraph: {
    title: "Online Quotation Generator | QuoteCraft",
    description:
      "Generate professional business quotations and calculate taxes, discounts, and milestones instantly with audit-ready precision.",
    url: `${SITE_CONFIG.domain}/quotation-generator`,
  },
};

const faqs = [
  {
    question: "Can I quote in different currencies such as INR, USD, EUR, or AED?",
    answer:
      "Yes, QuoteCraft supports all major ISO 4217 currencies with localized symbol placement, decimal formatting, and formal amount-in-words generation in both International and Indian Lakhs/Crores numbering systems.",
  },
  {
    question: "How does the generator calculate taxes?",
    answer:
      "You can assign individual tax rates to every line item, switch between tax-exclusive (tax added on top) and tax-inclusive (tax extracted from unit price) modes, and display a clean itemized tax breakdown.",
  },
  {
    question: "Can I group items into project phases or milestones?",
    answer:
      "Yes, line items can be organized into named phases or switched between Multi-Column Table, 2-Column Fee Schedule, Package Cards, Milestone Timeline, and Lump Sum presentation styles.",
  },
  {
    question: "Are discounts deducted before calculating GST or VAT?",
    answer:
      "Yes. Following international accounting standards, line-item percentage discounts are deducted from the item gross amount first so tax is computed strictly on the net taxable consideration.",
  },
  {
    question: "How does advance deposit and balance calculation work?",
    answer:
      "Under Tax & Pricing, you can specify an advance mobilization deposit (either as a percentage such as 50% or a fixed currency figure). The document summary displays both the deposit due upfront and the remaining balance due upon completion.",
  },
  {
    question: "Why does QuoteCraft use Decimal.js instead of standard JavaScript math?",
    answer:
      "Standard floating-point math in browsers can produce tiny binary rounding discrepancies (such as 0.1 + 0.2 = 0.30000000000000004). Decimal.js guarantees exact financial arithmetic down to the cent or paise.",
  },
];

export default function QuotationGeneratorPage() {
  const faqSchema = generateFaqSchema(faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Quotation Generator", item: "/quotation-generator" },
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
            <span className="font-semibold text-slate-800">Quotation Generator</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-4 border border-indigo-200">
            <Calculator className="h-3.5 w-3.5" />
            Dynamic Multi-Currency Calculation Engine
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Online Quotation Generator
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Eliminate manual spreadsheet errors and broken Excel formulas. Automatically compute line-item
            totals, trade discounts, inclusive or exclusive GST/VAT taxes, advance deposits, and balances
            due with audit-grade Decimal.js precision.
          </p>

          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition active:scale-95"
            >
              <span>Launch Quotation Generator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/quotation-pdf-maker"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>Explore PDF Export Features</span>
            </Link>
          </div>
        </header>

        {/* Feature Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Calculator className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Automated Tax Breakdown</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Supports variable per-line tax percentages, tax-inclusive and tax-exclusive pricing modes,
              and clear compliance formatting tailored for GST, VAT, and regional Sales Tax jurisdictions.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <DollarSign className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Amount in Words Engine</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automatically converts grand totals into formal commercial prose in both International
              (Millions/Billions) and Indian (Lakhs/Crores) numbering systems for purchase orders.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Layers className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Deposit &amp; Balance Due</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Define mobilization advances (such as a 30% or 50% retainer) and automatically calculate
              the remaining balance payable upon project milestone handover.
            </p>
          </div>
        </section>

        {/* Step-by-Step Formula & Tax Reference */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Pricing &amp; Tax Mechanics
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              How Automated Quotation Math &amp; Tax Formulas Work
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
              Procurement teams routinely audit quote math line by line before issuing a Purchase Order.
              Our generator enforces strict accounting order of operations so every figure reconciles:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-base">
                1. Tax-Exclusive Pricing (Standard B2B)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Used by software agencies, B2B suppliers, consultants, and contractors where unit rates
                exclude indirect tax:
              </p>
              <div className="rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs space-y-1">
                <div>Gross = Quantity × Unit Rate</div>
                <div>Discount = Gross × (Discount % ÷ 100)</div>
                <div>Taxable Value = Gross − Discount</div>
                <div>Tax = Taxable Value × (Tax Rate % ÷ 100)</div>
                <div className="text-emerald-400 font-bold">Line Total = Taxable Value + Tax</div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-base">
                2. Tax-Inclusive Pricing (Retail &amp; Consumer)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Used in European/UK retail, consumer services, and fixed-price bundles where the quoted
                unit price already contains GST or VAT:
              </p>
              <div className="rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs space-y-1">
                <div>Gross Inclusive = (Quantity × Rate) − Discount</div>
                <div>Taxable Base = Gross Inclusive ÷ (1 + Tax % ÷ 100)</div>
                <div>Extracted Tax = Gross Inclusive − Taxable Base</div>
                <div className="text-emerald-400 font-bold">Payable Total = Gross Inclusive</div>
              </div>
            </div>
          </div>
        </section>

        {/* Step-by-Step Workflow & Comparison */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              5-Step Workflow to Generate Accurate Quotes
            </h2>
            <ol className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Step 1 — Select Currency &amp; Format:</strong> Choose
                  your transaction currency (USD, INR, EUR, GBP, AED, AUD, etc.) and select an industry
                  presentation mode (table, schedule, cards, milestones, or lump sum).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Step 2 — Add Line Items &amp; Groups:</strong> Enter
                  service descriptions, SKU codes, quantities, and unit types (hrs, days, sqft, pcs).
                  Group items into logical phases for clearer executive review.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Step 3 — Configure Discounts &amp; Taxes:</strong> Apply
                  item-level rebates or overall quotation discounts, then pick Tax Exclusive or Tax
                  Inclusive calculation mode.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Step 4 — Set Deposit &amp; Terms:</strong> Define a
                  mobilization deposit percentage and verify warranty, revision, and payment clauses.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Step 5 — Preview &amp; Export PDF:</strong> Review the
                  live A4/Letter preview including amount-in-words and verification QR before downloading.
                </span>
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <span>Quotation vs. Invoice &amp; Industry Examples</span>
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Keep your commercial pipeline clean by issuing a <strong>quotation</strong> during pre-sale
              negotiation and issuing a separate <strong>tax invoice</strong> once accepted. While both
              documents itemize pricing and tax, only an invoice records recognized revenue or triggers
              GST/VAT filing obligations.
            </p>
            <div className="space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <strong className="text-slate-900 block mb-0.5">IT &amp; SaaS Implementation Example</strong>
                <span className="text-slate-600">
                  Phase 1 Cloud Setup ($2,500) + Phase 2 API Integration ($4,000) with 18% GST exclusive
                  and a 40% mobilization deposit ($3,068 due upfront).
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                <strong className="text-slate-900 block mb-0.5">Wholesale Trade Order Example</strong>
                <span className="text-slate-600">
                  25 Cartons Office Seating (SKU: CH-880) at $850/ctn with 8% volume discount applied before
                  10% sales tax, plus freight surcharge.
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Learn more in our{" "}
              <Link
                href="/guides/how-to-calculate-tax-in-quotation"
                className="text-blue-600 underline font-medium"
              >
                Quotation Tax Calculation Guide
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            <span>Quotation Generator Questions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, idx) => (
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
