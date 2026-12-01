import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateFaqSchema, generateBreadcrumbSchema } from "@/lib/seo/config";
import {
  Download,
  QrCode,
  PenTool,
  ArrowRight,
  Printer,
  CheckCircle2,
  FileText,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Quotation PDF Maker – Create & Download Multi-Page PDF Quotes | QuoteCraft",
  description:
    "Generate professional multi-page PDF business quotations directly in your browser. Includes crisp typography, corporate logos, signatures, QR codes, and A4/Letter formats.",
  openGraph: {
    title: "Quotation PDF Maker | QuoteCraft",
    description:
      "Generate high-resolution, printable multi-page PDF quotations without server upload or watermarks.",
    url: `${SITE_CONFIG.domain}/quotation-pdf-maker`,
  },
};

const faqs = [
  {
    question: "Is the generated PDF high resolution for printing?",
    answer:
      "Yes, QuoteCraft renders documents at high-DPI retina scale, ensuring crisp corporate logos, legible tables, and sharp typography when printed or viewed on desktop and mobile screens.",
  },
  {
    question: "Does the PDF support multiple pages for long item lists?",
    answer:
      "Yes, multi-page pagination cleanly splits long product or service schedules across pages, displays clear margins, and keeps summary totals and signatures well-proportioned.",
  },
  {
    question: "Are signatures, company stamps, and QR codes included in the PDF?",
    answer:
      "Yes, authorized signatory blocks, company seals, uploaded brand logos, and digital verification QR codes encoding key quote metrics are rendered directly inside the exported PDF.",
  },
  {
    question: "Can I choose between A4 and US Letter paper sizes?",
    answer:
      "Yes. You can switch between A4 (standard across Europe, India, Asia, and Australia), US Letter (standard in North America), and A5 in both Portrait and Landscape orientations.",
  },
  {
    question: "Are my confidential pricing figures uploaded to a remote server to make the PDF?",
    answer:
      "No. All PDF assembly happens locally inside your browser window. Your client names, unit margins, and custom terms never leave your device.",
  },
  {
    question: "What makes a quotation PDF different from a proforma invoice PDF?",
    answer:
      "A quotation PDF proposes pricing and scope prior to client approval, whereas a proforma or tax invoice PDF requests payment after an order is confirmed or fulfilled.",
  },
];

export default function QuotationPdfMakerPage() {
  const faqSchema = generateFaqSchema(faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Quotation PDF Maker", item: "/quotation-pdf-maker" },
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
            <span className="font-semibold text-slate-800">Quotation PDF Maker</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 mb-4 border border-purple-200">
            <Download className="h-3.5 w-3.5" />
            Client-Side Multi-Page PDF Engine
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Quotation PDF Maker
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            Generate and download publication-ready business quotation PDFs directly inside your
            browser without waiting for slow server queues. Includes multi-page pagination, embedded
            company logos, dynamic QR codes, and digital signature blocks with zero watermarks.
          </p>

          <div className="mt-8 flex flex-wrap justify-start gap-4">
            <Link
              href="/editor"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition active:scale-95"
            >
              <span>Generate PDF Quotation Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>Browse PDF Templates</span>
            </Link>
          </div>
        </header>

        {/* Capabilities Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Download className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">Instant In-Browser Download</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              No server conversion delays or email-gated downloads. Your PDF is assembled directly inside
              your browser window and saved instantaneously to desktop or mobile.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <PenTool className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">
              Authorized Signatures &amp; Stamps
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Incorporate executive signatory names, signature blocks, corporate seal badges, and legal
              acceptance terms so clients can sign and return proposals smoothly.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
              <QrCode className="h-5 w-5" />
            </div>
            <h2 className="font-bold text-slate-900 text-base mb-2">
              Digital Authentication QR Code
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Embed dynamic QR codes encoding quotation numbers, issuer credentials, and total amounts
              for tamper deterrence and rapid verification by enterprise procurement teams.
            </p>
          </div>
        </section>

        {/* Print & PDF Formatting Best Practices */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
              Document Formatting Standards
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              How to Prepare a Client-Ready PDF Quotation
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
              Sending an unformatted spreadsheet or editable Word file can look unprofessional and allows
              line items to shift unexpectedly on the recipient&apos;s screen. Exporting to locked PDF
              guarantees consistent presentation across every device:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Choose Regional Paper Size",
                body: "Use A4 (210 × 297 mm) for India, UK, Europe, UAE, and APAC buyers, or US Letter (8.5 × 11 in) for North American clients to avoid printer scaling cutoffs.",
              },
              {
                title: "Upload Clean Brand Logos",
                body: "Transparent PNG or crisp SVG logos sit cleanly on modern gradient banners and minimalist headers without ugly white square boxes.",
              },
              {
                title: "Check Tax & Bank Details",
                body: "Display your GSTIN, VAT, or EIN alongside IBAN, SWIFT, routing, or UPI details so buyers can approve and remit deposits immediately.",
              },
              {
                title: "Use Descriptive File Names",
                body: "QuoteCraft automatically names downloads using your quotation number (e.g., QT-2026-042.pdf) for effortless client filing and audit retrieval.",
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tax Tips, Comparison & Examples */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Printer className="h-5 w-5 text-blue-600" />
              <span>PDF Export vs. Browser Print-to-PDF</span>
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              QuoteCraft gives you both one-click direct PDF file generation and native CSS{" "}
              <code>@media print</code> browser printing:
            </p>
            <ul className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Direct Download PDF:</strong> Ideal when sending quick
                  email attachments from desktop or mobile browsers with deterministic multi-page slicing
                  and pixel-identical color banners.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Native Browser Print / Save as PDF:</strong> Preserves
                  selectable vector text and lets you print hard copies directly for on-site contract
                  signing and tender submissions.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              <span>Quotation PDF Compliance &amp; Industry Use Cases</span>
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Whether submitting a 4-page construction Bill of Quantities PDF, an executive consulting
              retainer proposal, or a 1-page freelance design quote, always keep your quotation PDF
              numbering sequence (e.g., <code>QT-2026-001</code>) distinct from your tax invoice sequence
              (e.g., <code>INV-2026-001</code>).
            </p>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 text-xs text-slate-600 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Audit-Ready Checklist Before Sending PDFs</span>
              </div>
              <p>
                Verify validity expiry date, tax-inclusive vs. tax-exclusive labels, authorized signature
                designation, and non-refundable deposit clauses before clicking Download PDF.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">PDF Generation FAQs</h2>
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
