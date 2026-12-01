import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG, generateBreadcrumbSchema } from "@/lib/seo/config";
import {
  Mail,
  LifeBuoy,
  Bug,
  MessageSquare,
  Clock,
  ShieldCheck,
  FileText,
  HelpCircle,
  ArrowRight,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us & Technical Support | QuoteCraft",
  description:
    "Get in touch with the QuoteCraft & NestMate Group team for technical support, bug reports, template requests, privacy inquiries, or advertising partnerships.",
  openGraph: {
    title: "Contact QuoteCraft Support | NestMate Group",
    description:
      "Reach QuoteCraft support at nestmategroup@gmail.com for assistance, bug reporting, or business inquiries.",
    url: `${SITE_CONFIG.domain}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Contact Us", item: "/contact" },
  ]);

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact QuoteCraft Support",
    url: `${SITE_CONFIG.domain}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: "NestMate Group — QuoteCraft",
      email: "nestmategroup@gmail.com",
      url: SITE_CONFIG.domain,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <div className="w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Contact Us</span>
        </nav>

        {/* Header */}
        <header className="mb-12 border-b border-slate-200 pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200">
            <Mail className="h-3.5 w-3.5" />
            Direct Team Support
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Contact QuoteCraft &amp; Support
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-3xl">
            Have a question about generating quotations, configuring GST or VAT rates, exporting
            multi-page PDFs, or partnering with NestMate Group? Our engineering and editorial support team
            reads every message and responds promptly.
          </p>
        </header>

        {/* Primary Contact Card & Response SLA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-8 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
              <LifeBuoy className="h-5 w-5 text-blue-600" />
              <span>Email Our Support &amp; Product Team</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Because QuoteCraft runs client-side without collecting user accounts or storing personal
              credentials on remote servers, email is the fastest and safest way to reach us directly.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Official Support &amp; Inquiries Email
                </span>
                <span className="font-mono text-base font-bold text-slate-900">
                  nestmategroup@gmail.com
                </span>
              </div>
              <a
                href="mailto:nestmategroup@gmail.com?subject=QuoteCraft%20Inquiry%20%2F%20Support"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition active:scale-95 shrink-0"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email Now</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
              <div className="flex items-start gap-2.5 bg-white/80 rounded-xl p-3.5 border border-slate-200/80">
                <Clock className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Response Time</span>
                  <span>Typically within 24–48 business hours (Monday to Saturday).</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white/80 rounded-xl p-3.5 border border-slate-200/80">
                <Building2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-900 block">Organization</span>
                  <span>Operated by NestMate Group (nestmategroup.online).</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Categories */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Common Inquiry Topics
            </h2>

            <div className="space-y-3 text-xs">
              <a
                href="mailto:nestmategroup@gmail.com?subject=QuoteCraft%20Bug%20Report"
                className="block rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 hover:border-blue-200 hover:bg-blue-50/40 transition"
              >
                <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <Bug className="h-3.5 w-3.5 text-rose-500" />
                  <span>Report a Technical Bug</span>
                </span>
                <span className="text-slate-600 leading-relaxed block">
                  PDF pagination glitches, calculation edge cases, or layout issues on specific browsers.
                </span>
              </a>

              <a
                href="mailto:nestmategroup@gmail.com?subject=QuoteCraft%20Template%20or%20Feature%20Request"
                className="block rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 hover:border-blue-200 hover:bg-blue-50/40 transition"
              >
                <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <MessageSquare className="h-3.5 w-3.5 text-blue-600" />
                  <span>Request Templates or Currencies</span>
                </span>
                <span className="text-slate-600 leading-relaxed block">
                  Suggest a new industry template, regional tax format, or document layout preset.
                </span>
              </a>

              <a
                href="mailto:nestmategroup@gmail.com?subject=QuoteCraft%20Privacy%20%2F%20Business%20Inquiry"
                className="block rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 hover:border-blue-200 hover:bg-blue-50/40 transition"
              >
                <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Privacy, Legal &amp; Partnerships</span>
                </span>
                <span className="text-slate-600 leading-relaxed block">
                  Questions regarding our Privacy Policy, Terms of Service, or commercial partnerships.
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Helpful Bug Report Guidelines & Self-Service Links */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs mb-10">
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Tips for Faster Technical Support
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            If you are contacting us regarding a formatting or PDF export question, including the
            following details helps us diagnose and resolve the issue on the first reply:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
            <li className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <strong>1. Device &amp; Browser:</strong> Mention whether you are using desktop or mobile,
              and which browser (Chrome, Edge, Safari, Firefox).
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <strong>2. Template &amp; Page Size:</strong> Let us know which starter template (e.g.,
              Modern Tech, Construction) and paper format (A4 or US Letter) you selected.
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <strong>3. Tax &amp; Currency Settings:</strong> Note whether you used tax-inclusive or
              tax-exclusive pricing, or specific currency codes.
            </li>
            <li className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <strong>4. Screenshot or Steps:</strong> Attach a screenshot (hiding any confidential client
              info) and describe the steps leading up to the behavior.
            </li>
          </ul>
        </section>

        {/* Self-Service Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/help"
            className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition flex items-center justify-between"
          >
            <div>
              <span className="font-bold text-slate-900 text-sm block">Help Center &amp; FAQs</span>
              <span className="text-xs text-slate-500">Instant answers to common questions</span>
            </div>
            <HelpCircle className="h-5 w-5 text-blue-600 shrink-0" />
          </Link>

          <Link
            href="/guides"
            className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition flex items-center justify-between"
          >
            <div>
              <span className="font-bold text-slate-900 text-sm block">Quotation Guides</span>
              <span className="text-xs text-slate-500">Tax, terms &amp; formatting tutorials</span>
            </div>
            <FileText className="h-5 w-5 text-indigo-600 shrink-0" />
          </Link>

          <Link
            href="/privacy"
            className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition flex items-center justify-between"
          >
            <div>
              <span className="font-bold text-slate-900 text-sm block">Privacy &amp; Cookies</span>
              <span className="text-xs text-slate-500">Data handling &amp; AdSense policy</span>
            </div>
            <ArrowRight className="h-5 w-5 text-slate-400 shrink-0" />
          </Link>
        </div>
      </div>
    </>
  );
}
