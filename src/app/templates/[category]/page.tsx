import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TEMPLATE_CATEGORIES_DATA } from "@/lib/seo/categoriesData";
import { generateFaqSchema, generateBreadcrumbSchema, SITE_CONFIG } from "@/lib/seo/config";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Briefcase,
  Layers,
  Calculator,
  FileText,
  BookOpen,
} from "lucide-react";

interface Props {
  params: {
    category: string;
  };
}

export function generateStaticParams() {
  return Object.keys(TEMPLATE_CATEGORIES_DATA).map((slug) => ({
    category: slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const data = TEMPLATE_CATEGORIES_DATA[params.category];
  if (!data) return {};

  return {
    title: data.title,
    description: data.metaDescription,
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      url: `${SITE_CONFIG.domain}/templates/${data.slug}`,
    },
  };
}

export default function CategoryTemplatePage({ params }: Props) {
  const data = TEMPLATE_CATEGORIES_DATA[params.category];
  if (!data) {
    notFound();
  }

  const faqSchema = generateFaqSchema(data.faqs);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Templates", item: "/templates" },
    { name: data.name, item: `/templates/${data.slug}` },
  ]);

  const otherCategories = Object.values(TEMPLATE_CATEGORIES_DATA)
    .filter((cat) => cat.slug !== data.slug)
    .slice(0, 4);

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

      <div className="w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/templates" className="hover:text-blue-600 transition">
            Templates
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">{data.name}</span>
        </nav>

        {/* Hero Section */}
        <header className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-xs">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 mb-4 border border-blue-200">
              <Sparkles className="h-3.5 w-3.5" />
              Specialized Industry Template
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {data.heading}
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{data.heroDescription}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/editor?template=${data.templateId}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition active:scale-95"
              >
                <span>Customize This Quotation Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
                <ShieldCheck className="h-4 w-4" />
                <span>Instant PDF • No Account Required</span>
              </div>
            </div>
          </div>
        </header>

        {/* Industry Overview & Key Fields + Sample Rates */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              <span>Industry Scope &amp; Purpose</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">{data.industryOverview}</p>

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Essential Fields Included
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              {data.keyFields.map((field, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-600" />
              <span>Professional Quoting Best Practices</span>
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 mb-6">
              {data.bestPractices.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Sample Deliverables &amp; Reference Rates
            </h3>
            <div className="space-y-2.5">
              {data.sampleItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-start gap-4 rounded-xl bg-slate-50 p-3 text-xs border border-slate-100"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{item.name}</span>
                    <span className="text-slate-500 leading-relaxed block mt-0.5">
                      {item.description}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-blue-600 shrink-0">{item.rate}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step-by-Step Guide for This Industry */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              How to Build Your Quote
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
              Step-by-Step Guide for {data.name} Quotations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.stepByStepGuide.map((step, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                <span className="font-mono text-xs font-bold text-blue-600 block mb-1">
                  STEP 0{idx + 1}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mb-1.5">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tax Tips & Quotation vs Invoice Guidance */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-emerald-600" />
              <span>GST, VAT &amp; Tax Compliance Guidance</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{data.taxAndComplianceTips}</p>
            <Link
              href="/guides/how-to-calculate-tax-in-quotation"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 pt-1"
            >
              <span>Read complete tax calculation formula guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              <span>Quotation vs. Invoice &amp; Estimate Workflow</span>
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{data.quotationVsInvoiceNote}</p>
            <Link
              href="/guides/quotation-vs-invoice"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 pt-1"
            >
              <span>Compare quotations vs. invoices in detail</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-600" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <h3 className="font-bold text-slate-900 text-sm mb-2">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Templates & Guides */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-blue-600" />
              <span>Explore More Industry Quotation Templates</span>
            </h2>
            <Link href="/templates" className="text-xs font-semibold text-blue-600 hover:underline">
              All Templates →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/templates/${cat.slug}`}
                className="rounded-xl border border-slate-200 bg-white p-3.5 hover:border-blue-300 transition text-xs"
              >
                <span className="font-bold text-slate-900 block">{cat.name}</span>
                <span className="text-slate-500 line-clamp-2 mt-0.5">{cat.heroDescription}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
