export interface CategoryLandingInfo {
  slug: string;
  name: string;
  templateId: string;
  title: string;
  metaDescription: string;
  heading: string;
  heroDescription: string;
  industryOverview: string;
  stepByStepGuide: Array<{ title: string; detail: string }>;
  taxAndComplianceTips: string;
  quotationVsInvoiceNote: string;
  keyFields: string[];
  bestPractices: string[];
  sampleItems: Array<{ name: string; description: string; rate: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const TEMPLATE_CATEGORIES_DATA: Record<string, CategoryLandingInfo> = {
  business: {
    slug: "business",
    name: "Business & Corporate",
    templateId: "corporate-executive",
    title: "Free Business Quotation Template & PDF Maker | QuoteCraft",
    metaDescription:
      "Generate formal business quotations online with corporate headers, itemized pricing tables, GST/VAT tax breakdown, and executive signature blocks. Free instant PDF.",
    heading: "Professional Business Quotation Template",
    heroDescription:
      "Designed for enterprises, commercial suppliers, and B2B service providers requiring structured proposals with tax compliance, remittance details, and executive sign-off.",
    industryOverview:
      "Corporate and B2B commercial proposals undergo scrutiny from procurement officers, department heads, and accounts payable auditors before a Purchase Order (PO) is approved. Unlike informal price lists, an enterprise business quotation must clearly isolate unit pricing, trade volume discounts, applicable indirect taxes (such as GST, VAT, or Sales Tax), payment milestones, and delivery SLAs. Using a standardized corporate format speeds up internal vendor onboarding and positions your company as a reliable commercial partner.",
    stepByStepGuide: [
      {
        title: "Verify Corporate Identifiers & Tax IDs",
        detail:
          "Include your registered legal entity name, headquarters address, Corporate Registration Number (CIN/EIN), and GSTIN or VAT number so procurement teams can onboard you without follow-up emails.",
      },
      {
        title: "Reference the Buyer's RFQ or PO Context",
        detail:
          "Specify the client's purchasing contact, department name, Project Reference, and valid-until expiration date (typically 30 days) in the top metadata block.",
      },
      {
        title: "Itemize Deliverables & Volume Rebates",
        detail:
          "List every service package or SKU on its own row with clear units, quantities, unit rates, and pre-tax discounts rather than burying fees inside a vague summary.",
      },
      {
        title: "Include Remittance & Signatory Blocks",
        detail:
          "Attach bank wire / ACH / IBAN details and an authorized corporate signatory line with title so the buyer can countersign and issue an advance deposit immediately.",
      },
    ],
    taxAndComplianceTips:
      "For B2B transactions, always quote unit rates on a tax-exclusive basis and display a separate itemized tax summary showing applicable GST (e.g., CGST/SGST splits in India) or VAT rates. Trade discounts must be deducted from the taxable base before tax is computed. Always confirm whether withholding tax (TDS) or reverse-charge rules apply to cross-border corporate services.",
    quotationVsInvoiceNote:
      "A business quotation serves as a pre-sale commercial offer locking in price and delivery terms upon acceptance; it does not create an accounting receivable entry. Only after the client countersigns the quotation or issues a formal Purchase Order should your finance team issue a separate sequential Tax Invoice (e.g., INV-2026-001) to trigger revenue recognition and GST/VAT filing.",
    keyFields: [
      "Company Registration & Tax IDs (CIN, GSTIN, VAT, EIN)",
      "Purchase Order (PO) & RFQ Reference Codes",
      "Authorized Executive Signatory with Designation",
      "Bank Wire, SWIFT & ACH Remittance Coordinates",
      "Multi-currency & Milestone Payment Breakdown",
    ],
    bestPractices: [
      "Always attach an authorized corporate signatory with official title and company stamp",
      "State quotation validity period clearly (typically 15 to 30 calendar days)",
      "Provide itemized tax schedules and formal amount-in-words totals for PO alignment",
    ],
    sampleItems: [
      {
        name: "Executive Strategic Advisory Retainer",
        description: "Monthly leadership strategy consultation, KPI governance, and board briefing",
        rate: "$4,500/mo",
      },
      {
        name: "Enterprise Compliance & Governance Audit",
        description: "Comprehensive corporate vendor audit, risk matrix, and remediation roadmap",
        rate: "$6,200",
      },
      {
        name: "Annual Managed Operations Support",
        description: "Dedicated account engineering team with quarterly business reviews",
        rate: "$12,000/yr",
      },
    ],
    faqs: [
      {
        question: "Can I add our corporate logo, signature, and official stamp?",
        answer:
          "Yes, you can upload a transparent PNG or SVG company logo, enable the authorized signature block, and toggle the official corporate seal directly inside the QuoteCraft editor.",
      },
      {
        question: "Is this format accepted by banks and enterprise procurement?",
        answer:
          "Yes, this template satisfies commercial procurement standards worldwide, including formal quotation numbering, itemized tax breakdowns, and amount-in-words totals.",
      },
      {
        question: "Should a corporate quote use Tax Exclusive or Tax Inclusive pricing?",
        answer:
          "Enterprise B2B buyers overwhelmingly prefer Tax Exclusive pricing because registered businesses reclaim input GST or VAT credits and budget net pre-tax expenses separately.",
      },
      {
        question: "How long should a corporate quotation remain valid?",
        answer:
          "Thirty (30) days is standard across corporate procurement. For proposals involving foreign currency exchange or hardware imports, 14 days protects against price volatility.",
      },
    ],
  },
  construction: {
    slug: "construction",
    name: "Construction & Contractors",
    templateId: "construction-contractor",
    title: "Construction Quotation Template & Contractor Bid Maker | QuoteCraft",
    metaDescription:
      "Create professional construction bids and contractor quotations. Granular labor, materials, equipment rental, permits, GST/VAT tax tips, and OSHA compliance terms.",
    heading: "Construction & Contractor Quotation Template",
    heroDescription:
      "Built for general contractors, civil engineers, builders, and trade specialists requiring phased project budgeting, Bill of Quantities (BOQ), and material breakdowns.",
    industryOverview:
      "Construction and remodeling bids carry substantial site-specific variables, fluctuating raw material costs, and phased inspection milestones. A vague one-line contractor quote invites costly disputes over extra excavation, permit delays, or material substitutions. A disciplined Bill of Quantities (BOQ) quotation separates site mobilization, structural raw materials, skilled trade labor, heavy equipment rental, and contingency allowances into transparent project phases so property owners and project architects can approve budgets with confidence.",
    stepByStepGuide: [
      {
        title: "Document Project Site & Drawing References",
        detail:
          "Specify the physical construction site address separately from the client's billing office, and reference architectural drawing revision numbers or site inspection dates.",
      },
      {
        title: "Group Line Items by Construction Phase",
        detail:
          "Organize your Bill of Quantities into logical stages—Site Prep & Demolition, Foundation & Structural Steel, MEP (Mechanical/Electrical/Plumbing), and Interior Finishing.",
      },
      {
        title: "Use Accurate Construction Units",
        detail:
          "Quote concrete, timber, tiles, and labor using standard measurement units (sq ft, cu m, linear ft, bags, tonnage, or crew-days) so site supervisors can verify quantities easily.",
      },
      {
        title: "Lock Retainage, Progress Billing & Change Orders",
        detail:
          "Define mobilization advance (e.g., 30% upfront), stage-gate progress draws, inclement weather extensions, and written change-order procedures for unforeseen subsurface issues.",
      },
    ],
    taxAndComplianceTips:
      "Construction works contracts frequently attract specialized tax rules—such as composite works-contract GST rates in India, CIS reverse-charge VAT in the UK, or distinct tax treatment between supplied tangible materials and on-site trade labor in US states. Always list your contractor license number and GST/VAT registration, and verify whether municipal permit fees are passed through at cost or taxed.",
    quotationVsInvoiceNote:
      "Use an Estimate during preliminary homeowner walkthroughs before architectural plans are stamped. Once blueprints and material specs are finalized, issue a formal Construction Quotation with a 14-day validity window due to lumber, cement, and steel price swings. Issue separate Progress Invoices only after each completed stage inspection.",
    keyFields: [
      "Project Site Physical Address & Drawing Revision Ref",
      "Bill of Quantities (BOQ) with Units (sq ft, cu m, bags)",
      "Mobilization Advance & Progress Retainage Terms",
      "Inclement Weather & Written Change Order Provisions",
      "Site Safety & Regulatory Permit Responsibility Clause",
    ],
    bestPractices: [
      "Group line items by project phase (Site Prep, Framing, MEP, Finishing) with subheadings",
      "Explicitly specify who bears costs for unforeseen underground or structural conditions",
      "Set a shorter 7-to-14-day quote validity window to hedge against material price spikes",
    ],
    sampleItems: [
      {
        name: "Site Excavation & Foundation Pouring",
        description: "Excavation to 6ft depth, #5 rebar cage reinforcement, and 4000 PSI concrete pour",
        rate: "$14,500",
      },
      {
        name: "Structural Steel & Framing Package",
        description: "Grade 50 structural steel beams, crane rigging, and certified welding installation",
        rate: "$28,000",
      },
      {
        name: "Commercial Electrical & Panel Upgrade",
        description: "400A main distribution panel, conduit rough-in, and municipal inspection coordination",
        rate: "$8,900",
      },
    ],
    faqs: [
      {
        question: "Does this template support grouping for materials, labor, and equipment?",
        answer:
          "Yes, QuoteCraft allows you to assign Group / Phase Headings to every line item so materials, skilled labor, and machinery rentals appear cleanly organized by stage.",
      },
      {
        question: "Should contractors display profit margins as a separate line item?",
        answer:
          "Generally no for fixed-price bids—build overhead and margin into your unit rates. Only cost-plus contracts typically itemize a transparent percentage contractor fee.",
      },
      {
        question: "How can I protect myself if lumber or steel prices jump after quoting?",
        answer:
          "Keep quotation validity strictly at 7 to 14 days and include a Material Price Escalation clause stating that supplier increases exceeding 5% require a revised change order.",
      },
      {
        question: "Can I include an advance mobilization deposit on the contractor quote?",
        answer:
          "Yes, configure an advance deposit percentage (typically 25%–40%) under Tax & Pricing to display both the upfront mobilization amount and remaining balance due.",
      },
    ],
  },
  "it-services": {
    slug: "it-services",
    name: "IT Infrastructure & Cloud",
    templateId: "it-cloud-services",
    title: "IT Services Quotation Template & Tech Proposal Maker | QuoteCraft",
    metaDescription:
      "Draft professional IT service quotations: cloud infrastructure, network deployments, SLA support tiers, cybersecurity packages, hardware specs, and recurring billing.",
    heading: "IT Services & Cloud Infrastructure Quotation Template",
    heroDescription:
      "Tailored for managed service providers (MSPs), IT consultants, cloud architects, and network engineers delivering enterprise hardware, cloud migrations, and SLA support.",
    industryOverview:
      "IT and managed service proposals must clearly separate one-time capital deployment work (hardware procurement, firewall installation, cloud migration engineering) from ongoing monthly or annual recurring operational commitments (24/7 NOC monitoring, SaaS seats, SLA support hours). Procurement and CTO stakeholders inspect exact hardware SKUs, software license tiers, uptime guarantees, and cybersecurity compliance before signing off on multi-year infrastructure budgets.",
    stepByStepGuide: [
      {
        title: "Separate One-Time Setup vs. Recurring SLA Costs",
        detail:
          "Use phase headings to split Phase 1 (Infrastructure Deployment & Migration) from Phase 2 (Ongoing Monthly Managed Services) so CFOs can separate CapEx from OpEx.",
      },
      {
        title: "Include Exact Hardware Part Numbers & SKUs",
        detail:
          "Enable the SKU / Code column for switches, servers, firewalls, and endpoint licenses to prevent hardware substitution misunderstandings.",
      },
      {
        title: "Define Service-Level Agreement (SLA) Metrics",
        detail:
          "State P1/P2 incident response windows (e.g., 15-minute critical response), support hours, and scheduled maintenance windows directly in item descriptions or terms.",
      },
      {
        title: "Clarify Third-Party Cloud Pass-Through Billing",
        detail:
          "Specify whether AWS, Azure, Google Cloud, or Microsoft 365 consumption fees are billed directly to the client's credit card or bundled with managed markup.",
      },
    ],
    taxAndComplianceTips:
      "IT quotations frequently blend physical hardware goods (which may carry distinct HSN/tariff tax codes and shipping freight) with digital engineering services or SaaS licensing. Separating hardware SKUs from engineering labor lines ensures accurate GST, VAT, or state sales tax calculation across hybrid deliverables.",
    quotationVsInvoiceNote:
      "Your IT Quotation locks in hardware procurement prices (typically valid 14 days due to OEM stock changes) and monthly SLA rates. Once accepted, invoice hardware procurement 100% upfront prior to placing distributor orders, and issue recurring monthly invoices for managed support retainers.",
    keyFields: [
      "SLA Response & Resolution Time Guarantees",
      "Cloud Server & Network Provisioning Specifications",
      "Cybersecurity & Data Privacy Safeguards",
      "OEM Hardware SKUs vs. Engineering Hourly Rates",
      "Backup, Failover & Disaster Recovery Protocols",
    ],
    bestPractices: [
      "List hardware SKUs and third-party vendor licenses as distinct line items",
      "State uptime SLA targets and support escalation hours clearly (e.g., 99.9% uptime)",
      "Specify post-deployment warranty periods and out-of-hours emergency engineering rates",
    ],
    sampleItems: [
      {
        name: "AWS Cloud High-Availability Cluster Setup",
        description: "Multi-region VPC, auto-scaling container cluster, RDS database, and WAF rules",
        rate: "$5,800",
      },
      {
        name: "24/7 Managed NOC & Endpoint Security",
        description: "EDR protection, automated patch management, and 15-min critical SLA (per 25 seats)",
        rate: "$1,450/mo",
      },
      {
        name: "Enterprise Firewall Appliance (SKU: FW-400G)",
        description: "Next-gen UTM appliance with 3-year threat intelligence subscription & rack mount",
        rate: "$2,150",
      },
    ],
    faqs: [
      {
        question: "Can I quote recurring monthly maintenance beside one-time setup fees?",
        answer:
          "Yes, group one-time setup fees and recurring retainers into separate headings and set clear unit labels such as 'mo', 'yr', 'seat', or 'hrs'.",
      },
      {
        question: "How do I include OEM hardware part numbers in the table?",
        answer:
          "Under Items & Layout, simply check the 'SKU' column toggle so manufacturer part numbers display alongside each hardware line item.",
      },
      {
        question: "Should cloud hosting bills be included in an MSP fixed quote?",
        answer:
          "Variable cloud usage (AWS/Azure bandwidth, storage) is best quoted as an estimated monthly pass-through or billed directly to the client's cloud account to avoid unexpected overage losses.",
      },
      {
        question: "How long should IT hardware quotations remain valid?",
        answer:
          "Seven (7) to fourteen (14) days is recommended for hardware-heavy IT proposals because distributor pricing and FX rates change rapidly.",
      },
    ],
  },
  freelance: {
    slug: "freelance",
    name: "Freelancers & Solopreneurs",
    templateId: "freelance-pro",
    title: "Freelance Quotation Template – Create Professional Quotes | QuoteCraft",
    metaDescription:
      "Clean, modern quotation format for freelancers, designers, copywriters, and independent consultants. Specify milestones, hourly rates, revision limits, and kill fees.",
    heading: "Freelance & Creative Quotation Template",
    heroDescription:
      "Empower your freelance business with polished quotations that establish immediate credibility, stop scope creep, cap revision rounds, and secure your upfront deposit.",
    industryOverview:
      "Independent freelancers, graphic designers, videographers, copywriters, and solo consultants often lose profitability not from underpricing their core skill, but from open-ended client expectations. When a proposal lacks clear deliverable counts, file formats, and revision caps, a 15-hour project quietly balloons into 40 hours of unpaid edits. A sharp freelance quotation serves simultaneously as your pricing sheet and mini project agreement—setting respectful boundaries before creative work begins.",
    stepByStepGuide: [
      {
        title: "Present Your Solo Brand Professionally",
        detail:
          "Upload your studio logo or monogram and include your business address, direct email, portfolio website, and tax ID so agencies and corporate clients treat you as a trusted vendor.",
      },
      {
        title: "Define Exact Deliverable Outputs & Counts",
        detail:
          "Instead of writing 'Website Design', specify '5 responsive Figma page templates (Home, About, Services, Pricing, Contact) with mobile breakpoints'.",
      },
      {
        title: "State Exact Revision Rounds & Hourly Overage",
        detail:
          "Specify 'Includes 2 rounds of consolidated feedback; additional rounds billed at $85/hr' so clients gather internal stakeholder notes before requesting edits.",
      },
      {
        title: "Require a 50% Upfront Booking Deposit",
        detail:
          "Configure a 40%–50% deposit in Tax & Pricing so your production calendar slot is locked only once the initial deposit clears.",
      },
    ],
    taxAndComplianceTips:
      "Depending on your country and annual turnover, independent freelancers may need to register for GST (India), VAT (UK/EU), or report 1099 income (US). If you are below your jurisdiction's mandatory GST/VAT threshold, toggle tax rates to 0% and hide the tax column cleanly while retaining your personal tax ID or PAN/EIN for corporate vendor compliance.",
    quotationVsInvoiceNote:
      "Never send an invoice before the client confirms your scope and pricing—send a Freelance Quotation first. Once the client approves the quotation in writing, issue an Invoice for the 50% booking deposit (Invoice #1), and issue the Final Balance Invoice upon delivering the approved assets.",
    keyFields: [
      "Explicit Revision Rounds Included (e.g., 2 consolidated rounds)",
      "Upfront Mobilization Deposit Percentage (30%–50%)",
      "Final Deliverable File Formats & IP Ownership Timing",
      "Kill Fee & Cancellation Policy After Kickoff",
    ],
    bestPractices: [
      "Never begin creative production without a signed quote and cleared upfront deposit",
      "Specify what is explicitly out of scope (e.g., stock photography licensing, copywriting, printing)",
      "Include an expiration date (14–30 days) so clients cannot claim old seasonal pricing months later",
    ],
    sampleItems: [
      {
        name: "Brand Identity Design Package",
        description: "3 primary logo concepts, color palette, typography guide, and final vector assets (.SVG, .AI)",
        rate: "$1,800",
      },
      {
        name: "Full Website UI/UX Figma Prototype",
        description: "Up to 6 responsive desktop & mobile layouts, interactive design system, 2 revision rounds",
        rate: "$2,400",
      },
      {
        name: "Technical Copywriting & SEO Messaging",
        description: "Conversion copy for landing pages and 4 product sheets (up to 3,500 words total)",
        rate: "$950",
      },
    ],
    faqs: [
      {
        question: "How do I stop clients from asking for endless free revisions?",
        answer:
          "Explicitly specify the number of included revision rounds (usually 2) right inside the item description and Terms & Conditions, along with your hourly rate for extra requests.",
      },
      {
        question: "Should freelancers quote hourly rates or fixed project packages?",
        answer:
          "Fixed package pricing is usually easier for clients to approve when deliverables are clearly bounded, while hourly rates work best for ongoing retainers or undefined maintenance.",
      },
      {
        question: "When should intellectual property (source files) transfer to the client?",
        answer:
          "Include a standard IP clause stating that full commercial rights and editable source files transfer to the client only upon receipt of 100% final payment.",
      },
      {
        question: "Can I use this template without registering a formal LLC or company?",
        answer:
          "Yes! Solo freelancers can enter their personal name or trading name as the issuer and hide corporate tax registration fields if not applicable.",
      },
    ],
  },
  "interior-design": {
    slug: "interior-design",
    name: "Interior Design & Architecture",
    templateId: "interior-architecture",
    title: "Interior Design Quotation Template & Estimate Format | QuoteCraft",
    metaDescription:
      "Elegant interior design quotations with room-by-room breakdowns, FF&E specifications, 3D render pricing, material procurement, and installation fees.",
    heading: "Interior Design & FF&E Quotation Template",
    heroDescription:
      "Sophisticated layouts tailored for interior designers, residential studios, and architects specifying spatial concepts, 3D renders, custom millwork, and FF&E procurement.",
    industryOverview:
      "Interior design and architectural fit-out proposals involve blending creative design retainers with physical Furniture, Fixtures, and Equipment (FF&E) procurement, custom joinery, lighting schedules, and contractor coordination. Clients invest far more smoothly when expenditures are grouped room-by-room (Living Suite, Kitchen Cabinetry, Master Bedroom) and design fees are cleanly separated from pass-through vendor merchandise and freight.",
    stepByStepGuide: [
      {
        title: "Organize Items Room by Room or Phase",
        detail:
          "Assign Group Headings such as 'Phase 1: Concept & 3D Visualization', 'Living Area FF&E', and 'Custom Kitchen Millwork' so clients can prioritize rooms easily.",
      },
      {
        title: "Separate Design Fees from FF&E Procurement",
        detail:
          "Clearly distinguish studio design consultation and 3D rendering fees from physical furniture, fabric, and lighting fixture allowances.",
      },
      {
        title: "Include Dimensions, Finishes & Lead Times",
        detail:
          "Note exact upholstery grades, stone finishes, and custom fabrication lead times (e.g., 6–8 weeks) in line descriptions to manage client move-in expectations.",
      },
      {
        title: "Clarify Freight, White-Glove Delivery & Returns",
        detail:
          "Specify shipping, customs duties, white-glove assembly, and non-returnable custom order policies inside your commercial terms.",
      },
    ],
    taxAndComplianceTips:
      "Interior design practices frequently handle mixed tax obligations: professional architectural design services may be taxed differently from resold furniture goods or site carpentry contracting. Always separate professional studio design fees from merchandise supply lines, and verify resale certificate rules for trade-only showroom purchases.",
    quotationVsInvoiceNote:
      "A design quotation outlines estimated FF&E budgets and fixed studio fees before showroom orders are placed. Because custom millwork and imported Italian or bespoke pieces are non-refundable once ordered, always convert approved FF&E quotes into a 100% procurement invoice prior to releasing vendor purchase orders.",
    keyFields: [
      "Room-by-Room Scope Grouping",
      "Furniture, Fixtures & Equipment (FF&E) Allowances",
      "Design Concept Fee vs. Procurement Coordination",
      "Custom Fabrication Lead Times & Freight Clauses",
    ],
    bestPractices: [
      "Group deliverables by room or design stage so clients can approve phased budgets",
      "Clarify whether freight, white-glove installation, and debris removal are included",
      "Retain ownership and copyright of floor plans and 3D renders until full settlement",
    ],
    sampleItems: [
      {
        name: "Living Room Concept & 4K 3D Renders",
        description: "Spatial floor plan, material mood boards, lighting layout, and 3 photorealistic renders",
        rate: "$2,200",
      },
      {
        name: "Custom Calacatta Marble Coffee Table",
        description: "Honed Calacatta gold slab top with brushed brass pedestal base (8-week lead time)",
        rate: "$3,100",
      },
      {
        name: "Bespoke Floor-to-Ceiling Oak Millwork",
        description: "Rift-cut white oak shelving with integrated warm LED strip channels and installation",
        rate: "$6,400",
      },
    ],
    faqs: [
      {
        question: "Can I organize my interior design quotation room by room?",
        answer:
          "Yes, enter the room name (e.g., 'Master Suite', 'Kitchen & Dining') in the Group / Phase Heading field on each item to generate clean grouped sections.",
      },
      {
        question: "How should I handle shipping and white-glove installation fees?",
        answer:
          "Include white-glove delivery and assembly as a dedicated line item or freight charge so clients understand total landed project costs upfront.",
      },
      {
        question: "What deposit should interior designers request for custom furniture?",
        answer:
          "Most studios require 50% upfront on design fees and 100% upfront payment on custom FF&E orders before placing orders with fabricators.",
      },
      {
        question: "Can I hide SKU codes or discount columns if presenting a clean package?",
        answer:
          "Yes, under Field Visibility or Table Columns you can toggle off SKU, Discount, or Unit Rate columns to present a clean architectural schedule.",
      },
    ],
  },
  "software-development": {
    slug: "software-development",
    name: "Software & Web Development",
    templateId: "software-dev",
    title: "Software Development Quotation Template – Agile Sprints | QuoteCraft",
    metaDescription:
      "Agile software development proposal template. Quote web apps, mobile apps, API integrations, QA testing sprints, cloud hosting, and IP ownership terms.",
    heading: "Software & Web Development Quotation Template",
    heroDescription:
      "Built for engineering agencies, SaaS builders, and full-stack software teams quoting product MVPs, agile sprints, API integrations, and cloud deployments.",
    industryOverview:
      "Software engineering projects carry inherent complexity around changing feature specs, third-party API limits, mobile OS approvals, and post-launch QA support. A strong software development quotation bridges technical architecture and commercial clarity—translating user stories, frontend/backend modules, database design, and QA testing sprints into clear milestone deliverables with unambiguous User Acceptance Testing (UAT) sign-off windows.",
    stepByStepGuide: [
      {
        title: "Structure by Development Milestones or Sprints",
        detail:
          "Group line items into Discovery & Architecture, Sprint 1–2 Core Backend/Frontend, Third-Party Integrations, and QA & Production Deployment.",
      },
      {
        title: "Name the Technology Stack & Supported Platforms",
        detail:
          "Clarify target frameworks (e.g., Next.js, React Native, Node.js, PostgreSQL) and supported desktop/mobile browser viewports directly inside deliverable notes.",
      },
      {
        title: "Define Third-Party SaaS & Cloud Costs",
        detail:
          "Specify that external API and hosting subscriptions (AWS, Vercel, Stripe, OpenAI, Twilio) are billed directly to the client's account.",
      },
      {
        title: "Specify UAT Window & Warranty Period",
        detail:
          "Establish a 10-to-14-day User Acceptance Testing review window per milestone and include a 30-to-60-day bug-fix warranty post-launch.",
      },
    ],
    taxAndComplianceTips:
      "Cross-border software development exports frequently qualify as zero-rated exports of services under India GST (LUT) or EU/UK VAT reverse-charge mechanisms when billing overseas B2B entities. Always include both parties' registered entity addresses and tax IDs (GSTIN/VAT/EIN) on the quotation so accounting teams apply the right tax rule.",
    quotationVsInvoiceNote:
      "Use a Software Quotation to lock down sprint budgets or fixed-bid MVP pricing prior to kicking off engineering work. Upon client sign-off, convert Milestone 1 into a formal kick-off invoice, then bill subsequent sprint invoices as each staging build passes UAT sign-off.",
    keyFields: [
      "Sprint Deliverables & Acceptance Milestones",
      "Technology Stack & Third-Party API Dependencies",
      "User Acceptance Testing (UAT) Review Window",
      "Source Code IP Assignment Upon Final Payment",
    ],
    bestPractices: [
      "Explicitly list supported browsers, iOS/Android versions, and responsive viewports",
      "Separate new feature change requests from post-launch bug-fix warranty support",
      "Use Milestone Timeline presentation mode to align engineering progress with payment gates",
    ],
    sampleItems: [
      {
        name: "MVP Frontend Architecture (Next.js & Tailwind)",
        description: "Responsive web app, role-based auth UI, dashboard charts, and WCAG accessibility",
        rate: "$6,500",
      },
      {
        name: "REST / GraphQL Backend Microservices",
        description: "Node.js API, PostgreSQL schema, JWT authentication, and Stripe webhook billing",
        rate: "$7,200",
      },
      {
        name: "Automated QA, Load Testing & CI/CD Setup",
        description: "End-to-end Playwright suite, GitHub Actions pipeline, and staging deployment",
        rate: "$2,400",
      },
    ],
    faqs: [
      {
        question: "Is source code ownership covered in the default terms?",
        answer:
          "Yes, you can configure intellectual property clauses in the Terms tab so full source code ownership transfers upon final milestone payment.",
      },
      {
        question: "Should software agencies quote fixed-bid or time & materials?",
        answer:
          "Use fixed-bid quotations for well-documented MVPs with locked wireframes; use hourly or sprint-retainer quotes when product requirements evolve during discovery.",
      },
      {
        question: "Can I present software quotes as a Milestone Timeline instead of a table?",
        answer:
          "Yes! In the Items & Layout tab, select 'Milestone Timeline' to render phased sprint stages cleanly.",
      },
      {
        question: "How should third-party API fees like Stripe or OpenAI be listed?",
        answer:
          "Note them as client-owned accounts or direct pass-through usage charges in your terms so your agency margin isn't eroded by usage spikes.",
      },
    ],
  },
  retail: {
    slug: "retail",
    name: "Retail & Wholesale",
    templateId: "retail-wholesale",
    title: "Wholesale & Retail Quotation Template | QuoteCraft",
    metaDescription:
      "High-volume wholesale quotation template with SKU codes, minimum order quantities (MOQ), tiered volume discounts, packaging, and freight shipping terms.",
    heading: "Wholesale & Bulk Distribution Quotation Template",
    heroDescription:
      "Designed for distributors, wholesalers, importers, and trade suppliers quoting large-volume inventory with exact SKU codes, tiered rebates, and shipping terms.",
    industryOverview:
      "Wholesale and B2B retail trade operates on tight unit margins, exact stock-keeping units (SKUs), Minimum Order Quantities (MOQs), carton or pallet packaging specs, and Incoterms freight clarity (FOB, CIF, Ex-Works). Whether responding to a supermarket buyer or a regional corporate distributor, your quotation must calculate tiered bulk discounts accurately before sales tax or GST and clarify lead times from warehouse dispatch to carrier handover.",
    stepByStepGuide: [
      {
        title: "Enable SKU & Unit Measurement Columns",
        detail:
          "Ensure SKU / Code, Quantity, Unit (ctn, pallet, box, pcs), Unit Rate, and Discount columns are toggled on so buyers can match products to inventory ERPs.",
      },
      {
        title: "State Minimum Order Quantities (MOQ)",
        detail:
          "Specify minimum carton or pallet volumes directly inside item descriptions alongside pack sizes (e.g., 'Carton of 12 units').",
      },
      {
        title: "Apply Tiered Volume Discounts Before Tax",
        detail:
          "Enter line-level bulk discount percentages or overall trade discounts so buyers clearly see their wholesale savings prior to tax calculation.",
      },
      {
        title: "Clarify Freight, Incoterms & Lead Times",
        detail:
          "State shipping method, palletization surcharges, FOB/CIF terms, and dispatch lead times (e.g., 'Ships within 5 business days of cleared deposit').",
      },
    ],
    taxAndComplianceTips:
      "In wholesale commerce, trade discounts deducted on the face of the quotation lower the taxable base for GST or VAT. For tax-exempt wholesale resellers in North America, verify the buyer's Resale Certificate number before setting line tax rates to 0%. In India, verify HSN codes and state-to-state IGST vs. intra-state CGST/SGST applicability.",
    quotationVsInvoiceNote:
      "Send a Wholesale Quotation (valid 7–14 days based on inventory allocation) when a trade buyer requests bulk pricing. Once confirmed, issue a Proforma Invoice if advance payment is required prior to warehouse dispatch, followed by the final GST/VAT Commercial Tax Invoice accompanying the shipment.",
    keyFields: [
      "SKU and Manufacturer Part Numbers (MPN)",
      "Minimum Order Quantity (MOQ) & Pack Sizing",
      "Volume Discount Schedules Applied Pre-Tax",
      "Packaging, Palletizing & Incoterms Freight Terms",
    ],
    bestPractices: [
      "Always state warehouse dispatch lead times and stock allocation expiry dates",
      "Detail freight responsibility clearly (FOB Origin, CIF, Ex-Works, or Free Local Delivery)",
      "Specify damaged-in-transit claim windows (e.g., 48 hours of delivery) and restocking fees",
    ],
    sampleItems: [
      {
        name: "Premium Ergonomic Office Chairs (SKU: CH-880)",
        description: "Breathable mesh back, 4D armrests, BIFMA certified (Pack: Carton of 5, MOQ: 4 ctns)",
        rate: "$850/ctn",
      },
      {
        name: "Dual-Monitor Articulated Gas Arms (SKU: MN-21)",
        description: "Heavy-duty aluminum clamp mount, VESA 75/100 compatible (Carton of 10)",
        rate: "$420/ctn",
      },
      {
        name: "Palletized Freight & Shrink-Wrap Handling",
        description: "Insured LTL commercial carrier delivery to loading dock with liftgate service",
        rate: "$340",
      },
    ],
    faqs: [
      {
        question: "Can I apply bulk volume discounts to specific product lines?",
        answer:
          "Yes, enter a line-item Discount (%) on any row or apply an overall Document Discount across the entire wholesale order.",
      },
      {
        question: "Does the template display SKU codes and pack units clearly?",
        answer:
          "Yes, enable the SKU column and enter units like 'ctn', 'pallet', 'gross', or 'kg' to match standard trade inventory workflows.",
      },
      {
        question: "How long should a wholesale inventory quote stay valid?",
        answer:
          "Seven (7) to fourteen (14) days is standard so unconfirmed quotes do not tie up limited warehouse stock during peak seasons.",
      },
      {
        question: "Can I add shipping or palletizing fees separately from merchandise?",
        answer:
          "Yes, add freight as a dedicated line item or under Additional Charges so buyers see both merchandise cost and logistics fees transparently.",
      },
    ],
  },
  consulting: {
    slug: "consulting",
    name: "Business & Management Consulting",
    templateId: "corporate-executive",
    title: "Management Consulting Quotation Template | QuoteCraft",
    metaDescription:
      "Professional proposal and fee structure quotation template for management consultants, HR advisors, financial specialists, and corporate strategists.",
    heading: "Consulting Proposal & Fee Quotation Template",
    heroDescription:
      "Structured for independent management advisors, strategy boutiques, and executive consultants proposing high-value advisory retainers, audits, and leadership workshops.",
    industryOverview:
      "Management consulting engagements are bought on executive trust, outcome clarity, and structured methodology rather than commodity unit prices. When pitching a CEO, CFO, or HR Director, your quotation must frame fees around tangible strategic deliverables—diagnostic interviews, market benchmark audits, operational playbooks, and leadership alignment workshops—while explicitly addressing confidentiality (NDA) and travel reimbursement policies.",
    stepByStepGuide: [
      {
        title: "Lead With an Executive Scope Summary",
        detail:
          "Use the Quotation Title and Introduction block to state the business challenge being solved and the measurable outcome of your engagement.",
      },
      {
        title: "Present Value-Based Deliverables or Retainers",
        detail:
          "Use '2-Column Schedule' or 'Package Cards' presentation mode if you want to focus executives on deliverable milestones rather than granular hours.",
      },
      {
        title: "Isolate Consulting Fees from Travel Expenses",
        detail:
          "Clearly state whether on-site airfare, hotel lodging, and ground transport are billed at actual cost with receipts or included in a flat workshop fee.",
      },
      {
        title: "Reference Mutual Confidentiality & NDA Terms",
        detail:
          "Include an explicit confidentiality clause assuring stakeholders that proprietary financial and operational findings remain strictly protected.",
      },
    ],
    taxAndComplianceTips:
      "Advisory and management consulting services are generally subject to standard service tax rates (such as 18% GST in India or standard VAT in the UK/EU) when delivered domestically. For international advisory clients, cross-border B2B consulting often qualifies for export zero-rating—document the client's corporate address and tax registration ID clearly.",
    quotationVsInvoiceNote:
      "Issue your Consulting Proposal Quotation during partner review and procurement approval. Once countersigned, issue an initial Retainer Invoice (typically 50% upfront or Month 1 retainer) prior to scheduling stakeholder interviews, and bill monthly or milestone invoices thereafter.",
    keyFields: [
      "Executive Scope & Objective Statement",
      "Stakeholder Interview & Audit Milestones",
      "Deliverable Reports & Executive Briefings",
      "Retainer Fees & Out-of-Pocket Travel Expense Policy",
    ],
    bestPractices: [
      "Separate core advisory fees from reimbursable travel and lodging expenses",
      "Define objective project completion and sign-off criteria upfront",
      "Include strict NDA / confidentiality language alongside a 30-day quote validity",
    ],
    sampleItems: [
      {
        name: "Digital Transformation Strategic Assessment",
        description: "Current-state workflow audit, 12 stakeholder interviews, and executive optimization roadmap",
        rate: "$12,000",
      },
      {
        name: "Executive Leadership Alignment Workshop (2 Days)",
        description: "Facilitated on-site strategy sessions with C-suite team and quarterly OKR charter",
        rate: "$5,500",
      },
      {
        name: "Ongoing Fractional Advisory Retainer",
        description: "Weekly executive advisory calls and strategic vendor evaluation (up to 15 hrs/mo)",
        rate: "$3,800/mo",
      },
    ],
    faqs: [
      {
        question: "Can I hide hourly rates and show only clean deliverable fees?",
        answer:
          "Yes! Select '2-Column Schedule' or 'Lump Sum' presentation style in the editor to present strategic deliverables and fixed fees without exposing hourly math.",
      },
      {
        question: "Can I quote monthly advisory retainers?",
        answer:
          "Yes, set the unit to 'month' or 'retainer' and specify monthly billing cadence and notice periods inside your Terms & Conditions.",
      },
      {
        question: "How should consultants handle travel and accommodation expenses?",
        answer:
          "Add a term stating that approved out-of-town travel and lodging are billed separately at actual cost upon submission of receipts.",
      },
      {
        question: "Is there an option to include an authorized signature block for executive approval?",
        answer:
          "Yes, enable the Signature Block so the client's executive sponsor can countersign and return the PDF directly.",
      },
    ],
  },
};
