import React, { useEffect, useRef, useState } from "react";
import { serviceCatalog, serviceGroups } from "./serviceCatalog.js";
import { servicePageContent, serviceProcesses } from "./servicePageContent.js";
import { industryCategories, industryPages } from "./industryPageContent.js";
import { leadershipProfiles } from "./leadershipProfiles.js";
import { resourceCategories } from "./resourceCategories.js";

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, "");

function withBasePath(url) {
  if (!BASE_PATH || typeof url !== "string" || !url.startsWith("/") || url.startsWith("//")) {
    return url;
  }
  if (url === BASE_PATH || url.startsWith(`${BASE_PATH}/`)) {
    return url;
  }
  return `${BASE_PATH}${url}`;
}

const profilePages = Object.fromEntries(leadershipProfiles.map(({ pageId, path, name, title, description }) => [
  pageId,
  { path, label: name, title, description },
]));
const servicePages = Object.fromEntries(serviceCatalog.map((category) => [
  `service-${category.id}`,
  {
    path: `/services/${category.id}/`,
    label: category.title,
    title: `${category.title} | AMCO Consultants`,
    description: category.description,
  },
]));
export const pages = {
  home: {
    path: "/",
    label: "Home",
    title: "U.S. Tax, Accounting & Business Services",
    description:
      "Practical U.S. tax preparation, bookkeeping, payroll, ITIN application assistance and business compliance support from AMCO Consultants.",
  },
  about: {
    path: "/about/",
    label: "About Us",
    title: "About AMCO Consultants | Your U.S. Accounting Partner",
    description:
      "Learn about AMCO Consultants’ mission, values, leadership, credentials and approach to U.S. tax and accounting services.",
  },
  arslanMohsan: {
    path: "/arslan-mohsan-and-co/",
    label: "Arslan Mohsan & Co.",
    title: "Arslan Mohsan & Co.",
    description:
      "Learn about Arslan Mohsan & Co., now presented online as M. A. S. H. & Co., and visit the firm's official website.",
  },
  industries: {
    path: "/industries/",
    label: "Industries",
    title: "Industries We Serve | AMCO Consultants",
    description:
      "Industry-focused bookkeeping, tax and accounting support for small businesses, online sellers, real estate, nonprofits and professional firms.",
  },
  services: {
    path: "/services/",
    label: "Services",
    title: "U.S. Tax & Accounting Services | AMCO Consultants",
    description:
      "Explore AMCO Consultants’ services, including tax preparation, bookkeeping, payroll, ITIN and CAA support, sales tax, business compliance and financial advisory.",
  },
  pricing: {
    path: "/pricing/",
    label: "Pricing",
    title: "Transparent Service Pricing | AMCO Consultants",
    description:
      "Review sample starting prices for U.S. tax preparation, bookkeeping, payroll, ITIN support and business compliance services.",
  },
  payment: {
    path: "/payment/",
    label: "Secure Payment",
    title: "Secure Payment | AMCO Consultants",
    description: "Review your subscription request and continue to a secure payment process.",
    robots: "noindex, nofollow",
  },
  resources: {
    path: "/resources/",
    label: "Resources",
    title: "Tax & Accounting Resource Center | AMCO Consultants",
    description:
      "Browse practical tax and accounting resources published by AMCO Consultants.",
  },
  resourceAdmin: {
    path: "/resources/manage/",
    label: "Owner Resource Manager",
    title: "Owner Resource Manager | AMCO Consultants",
    description: "Private owner access for managing the AMCO Consultants resource library.",
    robots: "noindex, nofollow",
  },
  contact: {
    path: "/contact/",
    label: "Contact",
    title: "Contact AMCO Consultants | Book a Consultation",
    description:
      "Tell AMCO Consultants about your U.S. tax or accounting needs and request a consultation.",
  },
  privacy: {
    path: "/privacy/",
    label: "Privacy Policy",
    title: "Privacy Policy | AMCO Consultants",
    description: "Learn what information the AMCO Consultants website handles and how it is used.",
  },
  terms: {
    path: "/terms/",
    label: "Terms of Service",
    title: "Website Terms of Service | AMCO Consultants",
    description: "Read the terms for using the AMCO Consultants website and its informational content.",
  },
  notFound: {
    path: "/404/",
    label: "Page Not Found",
    title: "Page Not Found | AMCO Consultants",
    description: "The page you requested could not be found.",
    robots: "noindex, nofollow",
  },
  ...profilePages,
  ...servicePages,
  ...industryPages,
};

export function getPageFromPath(path) {
  const routePath = BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))
    ? path.slice(BASE_PATH.length) || "/"
    : path;
  return Object.keys(pages).find((key) => pages[key].path === routePath) || "notFound";
}

const services = [
  {
    icon: "tax",
    title: "U.S. Tax Preparation",
    description: "Tax return preparation for individuals, nonresidents and eligible businesses.",
    detail: "Services may include federal and applicable state returns, estimated taxes, amended returns and information reporting.",
    href: "/services/individual-tax/",
  },
  {
    icon: "books",
    title: "Bookkeeping & Accounting",
    description: "Monthly bookkeeping, reconciliations, catch-up work and financial statements.",
    detail: "Get organized books, clear month-end reports and practical insight into your business finances.",
    href: "/services/bookkeeping/",
  },
  {
    icon: "team",
    title: "Payroll Services",
    description: "Payroll coordination, payroll reconciliations and year-end W-2 and 1099 support.",
    detail: "Payroll filing and payment services depend on the engagement scope and use of authorized systems.",
    href: "/services/payroll/",
  },
  {
    icon: "id",
    title: "IRS ITIN & CAA Services",
    description: "Form W-7 preparation, renewal support and verification of eligible identification documents.",
    detail: "For qualifying applicants with a U.S. federal tax purpose. Application outcomes and processing times are determined by the IRS.",
    href: "/services/itin-caa/",
  },
  {
    icon: "layers",
    title: "Business Formation & Compliance",
    description: "Formation coordination, EIN assistance, annual reporting and tax compliance support.",
    detail: "Business filing support is not legal advice. State requirements vary; consult a licensed attorney with legal questions.",
    href: "/services/business-compliance/",
  },
  {
    icon: "percent",
    title: "Sales Tax & Information Reporting",
    description: "Sales tax support, contractor reporting and applicable 1099 preparation.",
    detail: "Services can include registration coordination, reconciliations, reporting calendars and return preparation.",
    href: "/services/sales-tax/",
  },
  {
    icon: "chart",
    title: "CFO & Financial Advisory",
    description: "Budgets, cash-flow forecasts, management reports and financial planning support.",
    detail: "Make informed decisions with reports and guidance tailored to your business goals and engagement scope.",
    href: "/services/cfo/",
  },
  {
    icon: "network",
    title: "Accounting Outsourcing for CPA Firms",
    description: "Flexible bookkeeping, accounting and tax-season support for U.S. practices.",
    detail: "White-label support can be tailored to your firm’s workflows and review process.",
    href: "/services/cpa-outsourcing/",
  },
];

const industries = [
  ["person", "Individuals & families", "Tax return preparation, ITIN assistance for eligible applicants and year-round tax planning."],
  ["building", "U.S. small businesses", "Bookkeeping, payroll support, business tax preparation and compliance services."],
  ["globe", "Foreign-owned U.S. businesses", "Accounting and applicable federal reporting support for businesses with international owners."],
  ["rocket", "International entrepreneurs", "EIN and U.S. filing assistance, plus ongoing accounting support."],
  ["cart", "E-commerce sellers", "Payout reconciliation, inventory accounting and sales tax support."],
  ["home", "Real estate investors", "Property-level bookkeeping, rental income reporting and depreciation schedules."],
  ["heart", "Nonprofit organizations", "Bookkeeping, financial reporting and support with applicable Form 990-series filings."],
  ["network", "U.S. CPA firms", "Outsourced bookkeeping and tax preparation support for U.S. CPA firms."],
];

const reasons = [
  ["cap", "Professional accounting expertise", "A careful, documented approach to tax and accounting work."],
  ["chat", "Personalized client support", "We take the time to understand your needs and explain your options."],
  ["lock", "Confidentiality and data protection", "We exchange sensitive documents only through secure channels agreed upon in advance."],
  ["globe", "Support for international clients", "Remote consultations for U.S. and cross-border client needs."],
  ["clipboard", "Clear engagement terms", "Every engagement begins with a written scope, schedule and fee."],
  ["handshake", "Long-term client relationships", "Support can grow from a one-time return to ongoing bookkeeping and advisory services."],
];

const steps = [
  ["Book a consultation", "Choose a time for an initial conversation about your needs."],
  ["Discuss your needs", "We’ll learn about your situation, deadlines and goals."],
  ["Review a proposal", "Review the written scope, schedule and fee before work begins."],
  ["Begin the engagement", "Share documents using the secure process we agree on."],
  ["Receive ongoing support", "Get updates and reports as your needs change."],
];

const plans = [
  { name: "Essential bookkeeping", price: "$199/month", description: "Transaction categorization, bank reconciliation and monthly profit and loss reports.", subscription: true, monthlyPrice: 199 },
  { name: "Growth bookkeeping", price: "$349/month", description: "Essential bookkeeping with expanded reporting and periodic financial reviews.", subscription: true, monthlyPrice: 349 },
  { name: "Premium bookkeeping", price: "$599+/month", description: "Detailed reports and expanded support tailored to your accounting needs.", subscription: true, monthlyPrice: 599 },
  { name: "New ITIN application", price: "$149–$249", description: "Form W-7 preparation and eligible document verification, when applicable." },
  { name: "ITIN renewal", price: "$99–$199", description: "Renewal application support; fees depend on your circumstances and document requirements." },
  { name: "ITIN and tax return", price: "From $299", description: "ITIN assistance with an eligible individual federal tax return." },
  { name: "Payroll management", price: "From $99/month", description: "Estimated service fee; payroll software and third-party charges may be additional." },
  { name: "EIN application assistance", price: "From $99", description: "For eligible U.S. businesses. The IRS makes all application decisions and determines processing times." },
  { name: "Other tax and advisory services", price: "Custom quote", description: "Pricing for tax returns, bookkeeping cleanup, CFO services and CPA firm support is based on the scope of work." },
];

async function requestResourceApi(endpoint, options = {}) {
  const response = await fetch(endpoint, { credentials: "same-origin", ...options });
  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The resource service returned an invalid response.");
  }
  if (!response.ok) throw new Error(result.error || "The resource request could not be completed.");
  return result;
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string"
      ? resolve(reader.result)
      : reject(new Error("Could not read the selected image."));
    reader.onerror = () => reject(reader.error || new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

const faqs = [
  ["What services does AMCO Consultants provide?", "We provide U.S. tax preparation, bookkeeping, payroll support, ITIN application assistance through an IRS-authorized Certifying Acceptance Agent, business compliance services, sales tax and information reporting, financial advisory and accounting support for CPA firms."],
  ["Who may qualify for an ITIN?", "The IRS issues ITINs only to individuals who meet its eligibility requirements and need an ITIN for federal tax purposes. Eligibility depends on each applicant’s circumstances and supporting documents; approval is not guaranteed."],
  ["Do you prepare tax returns for U.S. residents and nonresidents?", "We prepare eligible U.S. individual and nonresident tax returns, based on your circumstances, filing requirements and agreed-upon engagement scope."],
  ["How does monthly bookkeeping work?", "Monthly pricing depends on transaction volume, the number of accounts, your software and your reporting needs. Before work begins, we confirm the records, deliverables and fee in writing."],
  ["Can you support my business’s payroll?", "We support payroll workflows, reconciliations and applicable reporting through agreed-upon systems. Software costs, tax payments and filing responsibilities are confirmed as part of each engagement."],
  ["What tax filings may apply to a foreign-owned U.S. LLC?", "Filing requirements depend on the LLC’s tax classification, ownership, activities and other facts. Some foreign-owned U.S. entities may need to file Form 5472 with a pro forma Form 1120. A review is needed to determine what applies."],
  ["Do you serve clients outside the United States?", "Yes. We offer remote consultations for eligible U.S. tax and accounting matters, subject to applicable requirements and the agreed-upon engagement scope."],
  ["How much does a consultation cost?", "We’ll confirm any consultation fee and proposed service fees before you book or begin an engagement. Sample starting prices are listed on our Pricing page."],
];

const navigationOrder = ["home", "about", "services", "industries", "pricing", "resources", "contact"];
const serviceMenuGroups = [
  {
    title: "Tax services",
    items: [
      ["Tax preparation", "Individual and business returns", "individual-tax"],
      ["Business tax services", "Federal and state business returns", "business-tax"],
      ["International tax", "Nonresidents and cross-border", "international-tax"],
      ["ITIN and CAA services", "Form W-7 and document review", "itin-caa"],
      ["Sales tax and 1099s", "Nexus, filings and 1099s", "sales-tax"],
      ["IRS notice assistance", "Notice review and response", "irs-notices"],
    ],
  },
  {
    title: "Accounting & Payroll",
    items: [
      ["Bookkeeping and accounting", "Monthly books and cleanup", "bookkeeping"],
      ["Payroll services", "Processing and reporting", "payroll"],
      ["Accounting automation", "System setup and integrations", "accounting-tech"],
      ["CPA firm outsourcing", "White-label support", "cpa-outsourcing"],
    ],
  },
  {
    title: "Business & Advisory",
    items: [
      ["Business compliance", "Formation and annual filings", "business-compliance"],
      ["CFO and advisory", "Forecasts, budgets and KPIs", "cfo"],
      ["Additional specialist services", "Estates, acquisitions and transitions", "specialist"],
    ],
  },
  {
    title: "Industry Accounting",
    items: [
      ["Real estate accounting", "For investors and landlords", "real-estate"],
      ["E-commerce accounting", "Amazon and Shopify sellers", "industry-specific"],
      ["Nonprofit accounting", "Funds, grants and Form 990", "nonprofit"],
    ],
  },
];

function Icon({ name, className = "" }) {
  const paths = {
    id: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M10 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-3 5a3 3 0 0 1 6 0" /></>,
    tax: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h2m4 0h2m-8 4h2m4 0h2M8 19h8" /></>,
    books: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 16a2 2 0 0 1 2-2h14M9 3v11" /></>,
    team: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    percent: <><path d="m19 5-14 14" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
    network: <><rect x="9" y="2" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="16" y="16" width="6" height="6" rx="1" /><path d="M12 8v4m-7 4v-4h14v4" /></>,
    person: <><circle cx="9" cy="8" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2m3-11 2 2 4-4" /></>,
    building: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M9 21v-4h6v4M8 7h2m4 0h2M8 11h2m4 0h2" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" /></>,
    rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 3c0 2.72-.78 7.5-5 11a22 22 0 0 1-4 2Z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0m1 7v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></>,
    cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39A2 2 0 0 0 9.64 16h9.72a2 2 0 0 0 1.96-1.61L23 6H6" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1z" /></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></>,
    cap: <><path d="m2 10 10-5 10 5-10 5-10-5Z" /><path d="M6 12v5c3.5 3 8.5 3 12 0v-5m4-2v6" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
    lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="18" rx="2" /><path d="M9 4.5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2V6H9zM9 12h6m-6 4h6" /></>,
    handshake: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-5-5a2 2 0 0 0-3 0l-1 1a2 2 0 0 1-3 0l-2-2 5-5a3 3 0 0 1 4 0l1 1 1-1a3 3 0 0 1 4 0l4 4-3 3" /><path d="m6 13-3 3 4 4 3-3" /></>,
    certified: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="M9 12l2 2 4-4" /></>,
    creditCard: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    warning: <><path d="M10.3 3.9 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
    target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    chevronDown: <path d="m6 9 6 6 6-6" />,
    chevronUp: <path d="m6 15 6-6 6 6" />,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.arrow}
    </svg>
  );
}

function Mark({ header = false }) {
  return <img className={header ? "brand-logo header-brand-logo" : "brand-logo"} src={withBasePath("/amco-consultants-wordmark-no-pen.png?v=1")} alt="AMCO Consultants" />;
}

function HeaderWordmark() {
  return <span className="brand-wordmark">AMCO <b>CONSULTANTS</b></span>;
}

function Header({ current }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [industriesHovered, setIndustriesHovered] = useState(false);
  const [industriesPinned, setIndustriesPinned] = useState(false);
  const servicesOpen = servicesHovered || servicesPinned;
  const industriesOpen = industriesHovered || industriesPinned;
  const servicesMenuRef = useRef(null);
  const servicesButtonRef = useRef(null);
  const industriesMenuRef = useRef(null);
  const industriesButtonRef = useRef(null);
  const industriesHoverCloseRef = useRef(null);

  useEffect(() => {
    if (!servicesOpen && !industriesOpen) return undefined;
    const closeWhenOutside = (event) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target)) {
        setServicesHovered(false);
        setServicesPinned(false);
      }
      if (industriesMenuRef.current && !industriesMenuRef.current.contains(event.target)) {
        setIndustriesHovered(false);
        setIndustriesPinned(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setServicesHovered(false);
        setServicesPinned(false);
        setIndustriesHovered(false);
        setIndustriesPinned(false);
        const activeButton = industriesOpen ? industriesButtonRef.current : servicesButtonRef.current;
        activeButton?.focus();
      }
    };
    document.addEventListener("pointerdown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [servicesOpen, industriesOpen]);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href={withBasePath("/")} aria-label="AMCO Consultants home">
          <Mark header />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navigationOrder.map((id) => {
            const page = pages[id];
            if (id === "services") {
              return <div className={`nav-service-menu${servicesOpen ? " is-open" : ""}`} key={id} ref={servicesMenuRef} onMouseEnter={() => { setServicesHovered(true); setIndustriesHovered(false); setIndustriesPinned(false); }} onMouseLeave={() => setServicesHovered(false)}>
                <button className="nav-service-trigger" type="button" aria-current={current === id ? "page" : undefined} aria-controls="services-mega-menu" aria-expanded={servicesOpen} ref={servicesButtonRef} onClick={() => {
                  if (servicesPinned) {
                    setServicesPinned(false);
                    setServicesHovered(false);
                  } else {
                    setIndustriesHovered(false);
                    setIndustriesPinned(false);
                    setServicesPinned(true);
                  }
                }}>
                  {page.label}<span className="nav-service-dot" aria-hidden="true" />
                </button>
                <div className="services-mega-menu" id="services-mega-menu">
                  <div className="services-mega-grid">
                    {serviceMenuGroups.map((group) => <section className="services-mega-group" key={group.title}>
                      <h2>{group.title}</h2>
                      <ul>{group.items.map(([label, detail, categoryId]) => <li key={categoryId}>
                        <a className="services-mega-link" href={withBasePath(`/services/${categoryId}/`)} onClick={() => { setServicesHovered(false); setServicesPinned(false); setIndustriesHovered(false); setIndustriesPinned(false); setMenuOpen(false); }}>
                          <strong>{label}</strong><span>{detail}</span>
                        </a>
                      </li>)}</ul>
                    </section>)}
                  </div>
                  <div className="services-mega-footer">
                    <a className="services-mega-all-link" href={withBasePath("/services/")} onClick={() => { setServicesHovered(false); setServicesPinned(false); setIndustriesHovered(false); setIndustriesPinned(false); setMenuOpen(false); }}>
                      View All Services<Icon name="arrow" />
                    </a>
                  </div>
                </div>
              </div>;
            }
            if (id === "industries") {
              return <div className={`nav-service-menu nav-industry-menu${industriesOpen ? " is-open" : ""}`} key={id} ref={industriesMenuRef} onMouseEnter={() => {
                window.clearTimeout(industriesHoverCloseRef.current);
                industriesHoverCloseRef.current = null;
                setIndustriesHovered(true);
                setServicesHovered(false);
                setServicesPinned(false);
              }} onMouseLeave={() => {
                window.clearTimeout(industriesHoverCloseRef.current);
                industriesHoverCloseRef.current = window.setTimeout(() => {
                  setIndustriesHovered(false);
                  industriesHoverCloseRef.current = null;
                }, 500);
              }}>
                <button className="nav-service-trigger" type="button" aria-current={current === id ? "page" : undefined} aria-controls="industries-mega-menu" aria-expanded={industriesOpen} ref={industriesButtonRef} onClick={() => {
                  if (industriesPinned) {
                    setIndustriesPinned(false);
                    setIndustriesHovered(false);
                  } else {
                    setServicesHovered(false);
                    setServicesPinned(false);
                    setIndustriesPinned(true);
                  }
                }}>
                  {page.label}<span className="nav-service-dot" aria-hidden="true" />
                </button>
                <div className="services-mega-menu industries-mega-menu" id="industries-mega-menu">
                  <div className="industries-mega-grid">
                    {industryCategories.map((industry) => <a className="industry-mega-link" href={withBasePath(industry.href)} key={industry.id} onClick={() => { setServicesHovered(false); setServicesPinned(false); setIndustriesHovered(false); setIndustriesPinned(false); setMenuOpen(false); }}>
                      <span className="industry-mega-icon" aria-hidden="true"><Icon name={industry.icon} /></span>
                      <span>{industry.title}</span>
                    </a>)}
                  </div>
                  <div className="services-mega-footer">
                    <a className="services-mega-all-link" href={withBasePath("/industries/")} onClick={() => { setServicesHovered(false); setServicesPinned(false); setIndustriesHovered(false); setIndustriesPinned(false); setMenuOpen(false); }}>
                      All Industries<Icon name="arrow" />
                    </a>
                  </div>
                </div>
              </div>;
            }
            return <a key={id} href={withBasePath(page.path)} aria-current={current === id ? "page" : undefined} onClick={() => { setMenuOpen(false); setServicesHovered(false); setServicesPinned(false); setIndustriesHovered(false); setIndustriesPinned(false); }}>
              {page.label}
            </a>;
          })}
        </nav>
        <div className="header-actions">
          {(current === "pricing" || current === "payment") && <a className="header-saved-card" href={withBasePath("/payment/#saved-payment-methods")} aria-label="Saved payment methods"><Icon name="creditCard" /><span>Saved cards</span></a>}
          <a className="nav-cta" href={withBasePath("/contact/")}>Book a consultation <Icon name="arrow" /></a>
        </div>
      </div>
    </header>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow">{children}</div>;
}

function ButtonLink({ href, children, secondary = false }) {
  return <a className={`button ${secondary ? "button-secondary" : ""}`} href={withBasePath(href)}>{children}<Icon name="arrow" /></a>;
}

function ServiceCard({ service }) {
  return <article className="service-card">
    <span className="icon-box"><Icon name={service.icon} /></span>
    <h3>{service.title}</h3>
    <p>{service.description}</p>
    <a className="text-link" href={withBasePath(service.href)}>Explore this service <Icon name="arrow" /></a>
  </article>;
}

function HomeTrustBar() {
  const credentials = [
    ["globe", "U.S. and international clients", "Support for U.S. residents, nonresidents and foreign-owned U.S. businesses."],
    ["lock", "Confidential service", "Sensitive documents are shared only through an agreed-upon secure process."],
    ["certified", "IRS-authorized CAA", "Eligible ITIN documents are reviewed by an individually authorized Certifying Acceptance Agent."],
  ];
  return <section className="home-trust-bar" aria-label="Our credentials and approach">
    <div className="home-trust-grid">
      {credentials.map(([icon, title, description]) => <article className="home-trust-item" key={title}>
        <Icon name={icon} />
        <div><h2>{title}</h2><p>{description}</p></div>
      </article>)}
    </div>
  </section>;
}

function ItinFeature() {
  const items = [
    "ITIN eligibility assessment",
    "Form W-7 preparation and review",
    "Certificate of Accuracy where permitted",
    "Applications with eligible tax returns",
    "ITIN renewal assistance",
  ];
  return <section className="itin-feature">
    <div className="itin-feature-inner">
      <div className="itin-feature-copy">
        <Eyebrow><Icon name="id" /> ITIN &amp; CAA Services</Eyebrow>
        <h2>Need Help With a U.S. ITIN Application?</h2>
        <p>We help eligible applicants prepare Form W-7 and supporting tax documents. An IRS-authorized Certifying Acceptance Agent reviews eligible identity documents. IRS rules determine which documents may be verified and whether originals are required.</p>
        <ButtonLink href={withBasePath("/services/itin-caa/")} secondary>Explore ITIN services</ButtonLink>
      </div>
      <div className="itin-feature-panel">
        <ul className="feature-check-list">{items.map((item) => <li key={item}><span><Icon name="check" /></span>{item}</li>)}</ul>
        <p>ITINs are issued by the IRS for federal tax purposes only. Approval is not guaranteed and an ITIN is not issued for every business or banking purpose.</p>
      </div>
    </div>
  </section>;
}

function BookkeepingFeature() {
  const items = ["Monthly bookkeeping", "Account reconciliation", "Cleanup bookkeeping", "Financial statements", "Management reporting", "QuickBooks Online and Xero"];
  return <section className="home-feature">
    <div className="home-feature-inner">
      <img className="home-feature-image" src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&amp;fit=crop&amp;w=1100&amp;q=80" alt="Bookkeeping documents and financial statements being reviewed at a desk" loading="lazy" />
      <div className="home-feature-copy">
        <Eyebrow>Bookkeeping &amp; Accounting</Eyebrow>
        <h2>Know Your Numbers. Make Better Decisions.</h2>
        <p>Accurate, reconciled books give you the information you need to manage cash, plan for taxes and grow with confidence.</p>
        <ul className="feature-check-list feature-check-list-light">{items.map((item) => <li key={item}><span><Icon name="check" /></span>{item}</li>)}</ul>
        <div className="feature-actions"><ButtonLink href={withBasePath("/services/bookkeeping/")}>Explore bookkeeping</ButtonLink><ButtonLink href={withBasePath("/pricing/")} secondary>View pricing</ButtonLink></div>
      </div>
    </div>
  </section>;
}

function OutsourcingFeature() {
  const items = ["White-label bookkeeping", "Account reconciliations", "Tax workpaper preparation", "Back-office accounting"];
  return <section className="home-feature home-feature-muted">
    <div className="home-feature-inner home-feature-reverse">
      <div className="home-feature-copy">
        <Eyebrow>For U.S. Accounting Firms</Eyebrow>
        <h2>A reliable accounting partner for your firm.</h2>
        <p>We support U.S. accounting firms with white-label bookkeeping, reconciliations, workpapers and back-office accounting services—all within your systems and review process.</p>
        <ul className="feature-check-list feature-check-list-light">{items.map((item) => <li key={item}><span><Icon name="check" /></span>{item}</li>)}</ul>
        <p className="feature-disclaimer">Engagements follow applicable confidentiality, tax-information disclosure and consent requirements.</p>
        <ButtonLink href={withBasePath("/services/cpa-outsourcing/")}>Explore outsourcing</ButtonLink>
      </div>
      <img className="home-feature-image" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&amp;fit=crop&amp;w=1100&amp;q=80" alt="Accounting professionals collaborating at a table" loading="lazy" />
    </div>
  </section>;
}

function FAQSection() {
  return <section className="faq-section" id="faqs">
    <div className="faq-section-inner">
      <div className="faq-intro">
        <Eyebrow>FAQ</Eyebrow>
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about our services, eligibility and engagement process.</p>
        <a className="text-link" href={withBasePath("/resources/")}>Explore our resources <Icon name="arrow" /></a>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => <details className="faq-item" key={question} open={index === 0}>
          <summary>{question}<span className="faq-toggle" aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>;
}

function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <Eyebrow>
          <a className="hero-category-link" href={withBasePath("/about/")}>
            <span className="status-dot" />
            U.S. TAX ACCOUNTING AND BUSINESS ADVISORY
            <Icon name="arrow" />
          </a>
        </Eyebrow>
        <h1>Clarity for every financial decision.</h1>
        <p className="hero-lede">Tax work can feel complicated. We make it clear. AMCO Consultants brings tax preparation, bookkeeping, payroll, ITIN support and compliance together for people and businesses who need a dependable U.S. partner.</p>
        <div className="button-row"><ButtonLink href={withBasePath("/contact/")}>Book a consultation</ButtonLink><ButtonLink href={withBasePath("/services/")} secondary>Explore our services</ButtonLink></div>
        <p className="hero-note"><strong>One team.</strong> One clear plan. Practical support at every step.</p>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&amp;fit=crop&amp;w=1200&amp;q=80" alt="Bookkeeping dashboard and financial reports on a laptop screen" fetchPriority="high" />
      </div>
    </section>
    <HomeTrustBar />
    <section className="section section-muted">
      <div className="section-heading heading-split"><div><Eyebrow>Our services</Eyebrow><h2>Tax, accounting and compliance support</h2><p>Focused services, a clear scope and support that fits your needs.</p></div><ButtonLink href={withBasePath("/services/")} secondary>View all services</ButtonLink></div>
      <div className="service-grid">{services.map((service) => <ServiceCard key={service.title} service={service} />)}</div>
    </section>
    <section className="section why-section">
      <div className="why-intro"><Eyebrow>Why AMCO Consultants?</Eyebrow><h2>A professional partner you can rely on</h2><p>We focus on accuracy, clear communication and responsible handling of your information — the qualities that matter in tax and accounting work.</p><a className="text-link home-about-link" href={withBasePath("/about/")}>Meet AMCO Consultants <Icon name="arrow" /></a><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Professionals collaborating around a table" loading="lazy" /></div>
      <div className="reason-grid">{reasons.map(([icon, title, text]) => <article className="reason" key={title}><span className="icon-box"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="section section-muted">
      <div className="center-heading"><Eyebrow>Who we serve</Eyebrow><h2>Support for individuals, businesses and firms</h2><p>Our clients range from first-time filers to established businesses and accounting practices.</p></div>
      <div className="industry-grid">{industries.map(([icon, title, text]) => <article className="industry-card" key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{text}</p><a className="text-link" href={withBasePath("/industries/")}>Explore industries <Icon name="arrow" /></a></div></article>)}</div>
    </section>
    <ProcessSection />
    <ItinFeature />
    <BookkeepingFeature />
    <OutsourcingFeature />
    <FAQSection />
    <Callout />
  </>;
}

function PageHero({ eyebrow, title, description }) {
  return <section className="page-hero"><div className="page-hero-inner"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>;
}

function AboutPage() {
  const values = [
    ["certified", "Integrity", "We describe our services and credentials accurately and give honest assessments, even when the answer is not what a client hoped for."],
    ["chart", "Accuracy", "Every figure should be supported by records. We reconcile, document and review before anything is filed."],
    ["lock", "Confidentiality", "Client information is used only to deliver agreed services and is exchanged through secure, agreed methods."],
    ["person", "Client focus", "We explain in plain language, respond promptly and tailor our work to the way each client operates."],
  ];
  const clientCommitments = [
    "A written proposal defining scope, deliverables and fees before work begins",
    "Organized document requests tailored to each engagement",
    "Review of work before anything is filed or delivered",
    "Plain-language explanations of results and next steps",
    "Clear boundaries: specialist and legal matters are referred to qualified professionals",
  ];
  const approachCards = [
    ["cap", "Professional expertise", "Our work is grounded in formal accounting education, applied to U.S. tax and accounting requirements."],
    ["lock", "Client confidentiality", "We never request sensitive documents through ordinary web forms. Secure exchange methods are agreed at the start of each engagement."],
    ["globe", "International client support", "We regularly assist nonresidents and foreign founders, with remote consultations and clear guidance on U.S. obligations."],
    ["chart", "Commitment to professional development", "Tax rules change. Ongoing study — including CPA qualification and MBA studies in progress — keeps our knowledge current."],
  ];
  return <>
    <section className="about-hero">
      <div className="about-hero-inner">
        <nav className="about-breadcrumb" aria-label="Breadcrumb"><a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><span aria-current="page">About Us</span></nav>
        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <Eyebrow>About AMCO Consultants</Eyebrow>
            <h1>Professional tax and accounting support built on trust</h1>
            <p>AMCO Consultants provides U.S. tax, accounting, bookkeeping, payroll and business compliance services to individuals, entrepreneurs, growing businesses and accounting firms in the United States and abroad.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&amp;fit=crop&amp;w=1200&amp;q=80" alt="Modern office interior with workspaces and a central hallway" fetchPriority="high" />
        </div>
      </div>
    </section>
    <section className="section about-overview">
      <div className="about-overview-grid">
        <div><Eyebrow>Company overview</Eyebrow><h2>Who we are</h2></div>
        <div className="about-overview-copy">
          <p>AMCO Consultants is a professional services firm focused on U.S. tax preparation, accounting, bookkeeping, payroll, business compliance, financial advisory and accounting outsourcing.</p>
          <p>We work with U.S. residents and businesses, nonresident taxpayers, international entrepreneurs with U.S. businesses and U.S. CPA firms seeking dependable accounting support. We also work across time zones and explain U.S. requirements in clear, practical terms.</p>
          <p>Our approach is straightforward: understand your situation, agree on a written scope, complete the work carefully and remain available to answer follow-up questions.</p>
        </div>
      </div>
    </section>
    <section className="section section-muted about-purpose">
      <div className="about-purpose-grid">
        <article className="purpose-card"><span className="icon-box"><Icon name="target" /></span><h2>Our mission</h2><p>To help individuals and businesses meet their U.S. tax and accounting obligations through accurate work, clear communication and responsible handling of their information.</p></article>
        <article className="purpose-card"><span className="icon-box"><Icon name="eye" /></span><h2>Our vision</h2><p>To be a trusted, long-term accounting partner for clients in the United States and around the world—known for professionalism, reliability and integrity.</p></article>
      </div>
    </section>
    <section className="section about-values">
      <div className="center-heading"><Eyebrow>Core values</Eyebrow><h2>The principles behind our work</h2></div>
      <div className="about-values-grid">{values.map(([icon, title, text]) => <article className="about-value" key={title}><span className="icon-box"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <section className="section section-muted about-leadership" id="leadership">
      <div className="about-section-heading"><Eyebrow>Professional profile</Eyebrow><h2>Leadership and credentials</h2><p>Meet the professionals who support our work.</p></div>
      <div className="about-leadership-grid">
        {leadershipProfiles.map(({ initials, credentialLabel, name, summary, path }) => <article className="about-leader-card" key={name}>
          <div className="about-leader-portrait">
            <span className="about-leader-portrait-credentials">{credentialLabel}</span>
            <span className="about-leader-portrait-initials" aria-hidden="true">{initials}</span>
          </div>
          <div className="about-leader-card-content">
            <h3>{name}</h3>
            <p className="about-leader-card-summary">{summary}</p>
            <a className="about-profile-link" href={withBasePath(path)}>View profile <Icon name="arrow" /></a>
          </div>
        </article>)}
      </div>
    </section>
    <section className="section about-approach">
      <div className="about-approach-grid">
        <div className="about-approach-copy">
          <Eyebrow>Professional approach</Eyebrow>
          <h2>How we work with clients</h2>
          <p>Our service philosophy is built on preparation, transparency and follow-through.</p>
          <ul className="about-commitments">{clientCommitments.map((item) => <li key={item}><span><Icon name="check" /></span>{item}</li>)}</ul>
        </div>
        <div className="about-approach-cards">{approachCards.map(([icon, title, text]) => <article className="approach-card" key={title}><span className="icon-box"><Icon name={icon} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </div>
      <p className="about-scope-note"><Icon name="chat" /><span><strong>Scope of professional services</strong><br />AMCO Consultants is not a licensed U.S. CPA firm and does not provide audit, attest, legal, or investment advisory services. CAA authorization belongs to the named individual and does not grant unlimited authority to represent taxpayers before the IRS. AMCO Consultants is not affiliated with or endorsed by the IRS.</span></p>
    </section>
    <section className="about-cta-section">
      <div className="about-cta">
        <div><h2>Let’s discuss how we can help.</h2><p>Book a consultation to talk through your tax and accounting needs.</p></div>
        <div className="about-cta-actions"><ButtonLink href={withBasePath("/contact/")}>Book a consultation</ButtonLink><ButtonLink href={withBasePath("/contact/")} secondary>Request a quote</ButtonLink></div>
      </div>
    </section>
  </>;
}

function ArslanMohsanPage() {
  const capabilities = [
    ["certified", "Assurance", "Professional assurance services for organizations seeking independent financial review."],
    ["tax", "Tax", "Tax support shaped around the needs of individuals and organizations working across borders."],
    ["chart", "ERP and finance systems", "Technology and process support to help organizations manage their finance operations."],
    ["globe", "Advisory", "Business and financial guidance informed by an international perspective."],
  ];
  return <>
    <PageHero
      eyebrow="Professional firm"
      title="Arslan Mohsan & Co."
      description="A chartered accountancy and advisory practice with an international outlook."
    />
    <section className="section about-overview arslan-firm-overview">
      <div className="about-overview-grid">
        <div><Eyebrow>About the firm</Eyebrow><h2>A trusted name, with a global perspective</h2></div>
        <div className="about-overview-copy">
          <p>Founded as Arslan Mohsan &amp; Co., the practice now presents itself online as M. A. S. H. &amp; Co. Its work spans assurance, tax, finance systems and business advisory.</p>
          <p>For the firm's current services, credentials, locations and contact details, visit its official website.</p>
          <a className="button arslan-firm-website-link" href="https://www.charteredaccountant.pk/about" target="_blank" rel="noopener noreferrer">
            Visit M. A. S. H. &amp; Co. <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
    <section className="section section-muted about-values arslan-firm-capabilities">
      <div className="center-heading"><Eyebrow>Areas of practice</Eyebrow><h2>Professional support for a changing business world</h2></div>
      <div className="about-values-grid">
        {capabilities.map(([icon, title, text]) => <article className="about-value" key={title}>
          <span className="icon-box"><Icon name={icon} /></span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>)}
      </div>
    </section>
  </>;
}

function LeadershipProfilePage({ profile }) {
  return <>
    <section className="service-banner">
      <div className="service-banner-inner">
        <nav className="service-breadcrumb" aria-label="Breadcrumb">
          <a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><a href={withBasePath("/about/#leadership")}>Leadership</a><span aria-hidden="true">›</span><span aria-current="page">{profile.name}</span>
        </nav>
        <div className="service-banner-copy">
          <Eyebrow>Professional profile</Eyebrow>
          <h1>{profile.name}</h1>
          <p>{profile.summary}</p>
        </div>
      </div>
    </section>
    <section className="section section-muted leadership-profile-section">
      <div className="leadership-profile-layout">
        <aside className="leadership-profile-sidebar">
          <div className="leadership-profile-portrait">
            <span className="about-leader-portrait-credentials">{profile.credentialLabel}</span>
            <span className="about-leader-portrait-initials" aria-hidden="true">{profile.initials}</span>
          </div>
          <h2>{profile.name}</h2>
        </aside>
        <article className="leadership-profile-bio">
          <Eyebrow>Leadership profile</Eyebrow>
          <h2>Experience and background</h2>
          {profile.paragraphs.map((paragraph, index) => <p key={`${profile.pageId}-${index}`}>{paragraph}</p>)}
          {profile.credentials && <div className="about-credentials leadership-profile-credentials">
            <h3>Professional credentials</h3>
            <ul>{profile.credentials.map(({ title, detail, status }) => <li key={title}>
              <Icon name={status === "Held" ? "certified" : "clock"} />
              <div className="credential-description"><strong>{title}</strong>{detail && <span>{detail}</span>}</div>
              <span className={`credential-status${status === "Held" ? " is-held" : ""}`}>{status}</span>
            </li>)}</ul>
            <p className="credentials-note"><Icon name="chat" /><span><strong>About these credentials</strong><br />{profile.credentialsNote}</span></p>
          </div>}
        </article>
      </div>
      <a className="text-link leadership-back-link" href={withBasePath("/about/#leadership")}><Icon name="arrow" />Back to all leadership profiles</a>
    </section>
  </>;
}

function IndustryRevealGrid({ className, children }) {
  const [isVisible, setIsVisible] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return <div ref={gridRef} className={`industry-reveal-grid ${className}${isVisible ? " is-visible" : ""}`}>{children}</div>;
}

function IndustriesPage() {
  return <>
    <section className="service-detail-hero industry-page-hero">
      <div className="service-detail-hero-inner">
        <nav className="service-detail-breadcrumb" aria-label="Breadcrumb">
          <a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><span aria-current="page">Industries</span>
        </nav>
        <div className="service-detail-hero-grid">
          <div className="service-detail-hero-copy">
            <Eyebrow>Industries We Serve</Eyebrow>
            <h1>Accounting That Understands Your Industry</h1>
            <p>Revenue recognition, cost tracking and compliance look different in every sector. We tailor bookkeeping, reporting and tax support to the way your business operates.</p>
          </div>
          <img className="service-detail-hero-image" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" alt="Modern office towers viewed from below" fetchPriority="high" />
        </div>
      </div>
    </section>
    <section className="industry-directory-section" id="industry-directory">
      <div className="industry-directory-inner">
        <div className="industry-directory-heading">
          <h2>Industry Directory</h2>
          <p>Select an industry to see common challenges and the services that help.</p>
        </div>
        <IndustryRevealGrid className="industry-directory-grid">
          {industryCategories.map((industry, index) => <article className="industry-directory-card industry-reveal-card" id={industry.id} key={industry.id} style={{ animationDelay: `${index * 140}ms` }}>
            <img className="industry-category-image" src={withBasePath(industry.image)} alt={industry.imageAlt} loading="lazy" decoding="async" />
            <div className="industry-directory-card-content">
          <span className="industry-directory-icon" style={{ animationDelay: `${index * 140 + 180}ms` }}><Icon name={industry.icon} /></span>
              <h3>{industry.title}</h3>
              <p>{industry.description}</p>
              <a className="text-link" href={withBasePath(industry.href)}>View industry<Icon name="arrow" /></a>
            </div>
          </article>)}
        </IndustryRevealGrid>
      </div>
    </section>
    <section className="bottom-cta industry-page-cta">
      <div className="bottom-cta-copy">
        <h2>Don’t see your industry listed?</h2>
        <p>We work with many types of businesses. Tell us about yours.</p>
      </div>
      <div className="bottom-cta-actions">
        <ButtonLink href={withBasePath("/contact/")}>Book a Consultation</ButtonLink>
        <ButtonLink href={withBasePath("/contact/")} secondary>Contact Us</ButtonLink>
      </div>
    </section>
  </>;
}

function IndustryDetailPage({ industry }) {
  const otherIndustries = industryCategories.filter((item) => item.id !== industry.id).slice(0, 4);
  return <>
    <section className="service-detail-hero industry-detail-hero">
      <div className="service-detail-hero-inner">
        <nav className="service-detail-breadcrumb" aria-label="Breadcrumb">
          <a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span>
          <a href={withBasePath("/industries/")}>Industries</a><span aria-hidden="true">›</span>
          <span aria-current="page">{industry.title}</span>
        </nav>
        <div className="service-detail-hero-grid industry-detail-hero-grid">
          <div className="service-detail-hero-copy industry-detail-hero-copy">
            <Eyebrow>Industry Focus</Eyebrow>
            <h1>Accounting and Tax Support for {industry.title}</h1>
            <p>{industry.heroDescription}</p>
            <div className="service-detail-hero-actions">
              <ButtonLink href={withBasePath("/contact/")}>Book a Consultation</ButtonLink>
              <ButtonLink href={withBasePath("/contact/")} secondary>Request a Quote</ButtonLink>
            </div>
          </div>
          <img className="service-detail-hero-image industry-detail-hero-image" src={withBasePath(industry.image)} alt={industry.imageAlt} fetchPriority="high" />
        </div>
      </div>
    </section>

    <section className="industry-detail-overview">
      <div className="industry-detail-overview-grid">
        <article className="industry-detail-list-card industry-challenges-card">
          <h2>Common challenges</h2>
          <ul>{industry.challenges.map((challenge) => <li key={challenge}><Icon name="warning" /><span>{challenge}</span></li>)}</ul>
        </article>
        <article className="industry-detail-list-card industry-support-card">
          <h2>How we help</h2>
          <ul>{industry.support.map((item) => <li key={item}><Icon name="check" /><span>{item}</span></li>)}</ul>
        </article>
      </div>
    </section>

    <section className="industry-detail-services">
      <div className="industry-detail-container">
        <div className="industry-detail-section-heading">
          <Eyebrow>Relevant Services</Eyebrow>
          <h2>Services for {industry.title}</h2>
        </div>
        <IndustryRevealGrid className="industry-detail-services-grid">
          {industry.services.map((service, index) => <article className="industry-detail-service-card industry-reveal-card" key={service.id} style={{ animationDelay: `${index * 70}ms` }}>
            <span className="industry-detail-service-icon" style={{ animationDelay: `${index * 70 + 180}ms` }}><Icon name={service.icon} /></span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a className="text-link" href={withBasePath(service.href)}>Learn more<Icon name="arrow" /></a>
          </article>)}
        </IndustryRevealGrid>
      </div>
    </section>

    <section className="industry-detail-other">
      <div className="industry-detail-container">
        <div className="industry-detail-other-heading">
          <h2>Other Industries</h2>
          <a className="text-link" href={withBasePath("/industries/")}>All industries<Icon name="arrow" /></a>
        </div>
        <IndustryRevealGrid className="industry-detail-other-grid">
          {otherIndustries.map((other, index) => <article className="industry-directory-card industry-reveal-card" key={other.id} style={{ animationDelay: `${index * 70}ms` }}>
            <img className="industry-category-image" src={withBasePath(other.image)} alt={other.imageAlt} loading="lazy" decoding="async" />
            <div className="industry-directory-card-content">
              <span className="industry-directory-icon" style={{ animationDelay: `${index * 70 + 180}ms` }}><Icon name={other.icon} /></span>
              <h3>{other.title}</h3>
              <p>{other.description}</p>
              <a className="text-link" href={withBasePath(other.href)}>View industry<Icon name="arrow" /></a>
            </div>
          </article>)}
        </IndustryRevealGrid>
      </div>
    </section>

    <section className="bottom-cta industry-detail-cta">
      <div className="bottom-cta-copy">
        <h2>Let’s talk about your accounting needs.</h2>
        <p>Book a consultation to discuss bookkeeping, tax and reporting for {industry.title.toLowerCase()}.</p>
      </div>
      <div className="bottom-cta-actions">
        <ButtonLink href={withBasePath("/contact/")}>Book a Consultation</ButtonLink>
        <ButtonLink href={withBasePath("/contact/")} secondary>Request a Quote</ButtonLink>
      </div>
    </section>
  </>;
}

function ServiceDirectory() {
  const [activeGroup, setActiveGroup] = useState("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(() => Object.fromEntries(serviceCatalog.map((category) => [category.id, false])));
  const term = search.trim().toLowerCase();
  const taxCategoryOrder = ["individual-tax", "business-tax", "sales-tax", "itin-caa"];
  const filteredCategories = serviceCatalog
    .filter((category) => activeGroup === "all" || category.group === activeGroup)
    .sort((left, right) => {
      if (activeGroup !== "tax") return 0;
      const leftOrder = taxCategoryOrder.indexOf(left.id);
      const rightOrder = taxCategoryOrder.indexOf(right.id);
      return (leftOrder < 0 ? taxCategoryOrder.length : leftOrder)
        - (rightOrder < 0 ? taxCategoryOrder.length : rightOrder);
    })
    .map((category) => {
      const titleMatches = `${category.title} ${category.description}`.toLowerCase().includes(term);
      const matchingServices = !term || titleMatches
        ? category.services
        : category.services.filter((service) => service.toLowerCase().includes(term));
      return { category, matchingServices };
    })
    .filter(({ matchingServices }) => matchingServices.length > 0);
  const visibleServices = filteredCategories.reduce((total, item) => total + item.matchingServices.length, 0);

  function toggleCategory(id) {
    setExpanded((current) => ({ ...current, [id]: !current[id] }));
  }

  return <>
    <section className="service-filter-section" aria-label="Find a service">
      <div className="service-filter-toolbar">
        <div className="service-filter-tabs" role="group" aria-label="Filter services by category">
          {serviceGroups.map((group) => {
            const count = group.id === "all"
              ? serviceCatalog.length
              : serviceCatalog.filter((category) => category.group === group.id).length;
            return <button
              className={`service-filter-button${activeGroup === group.id ? " is-active" : ""}`}
              type="button"
              key={group.id}
              aria-pressed={activeGroup === group.id}
              onClick={() => setActiveGroup(group.id)}
            >
              {group.label}<span>{count}</span>
            </button>;
          })}
        </div>
        <label className="service-search">
          <span className="sr-only">Search services</span>
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search services (e.g., Form 1099, Xero, or FBAR)"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      <div className="service-results-bar" aria-live="polite">
        <p>
          {term
            ? `Showing ${filteredCategories.length} of ${serviceCatalog.length} categories · ${visibleServices} matching services`
            : `Showing ${filteredCategories.length} of ${serviceCatalog.length} categories`}
        </p>
      </div>
    </section>
    <section className="service-directory-section" aria-label="Service categories">
      {filteredCategories.length > 0 ? <div className="service-directory-grid">
        {filteredCategories.map(({ category, matchingServices }) => {
          const isExpanded = expanded[category.id];
          const shownServices = isExpanded ? matchingServices : matchingServices.slice(0, 3);
          return <article className="service-directory-card" id={category.id} key={category.id}>
            <div className="directory-card-heading">
              <span className="directory-icon"><Icon name={category.icon} /></span>
              <div>
                <p className="directory-kicker">Category {category.letter} · {category.services.length} services</p>
                <h2><a href={withBasePath(`/services/${category.id}/`)}>{category.title}</a></h2>
              </div>
            </div>
            <p className="directory-description">{category.description}</p>
            <ul className="directory-service-list">
              {shownServices.map((service) => <li key={service}>{service}</li>)}
            </ul>
            <div className="directory-card-footer">
              {matchingServices.length > 3 && <button type="button" className="show-services-button" aria-expanded={isExpanded} onClick={() => toggleCategory(category.id)}>
                {isExpanded ? "Show fewer" : `Show all ${matchingServices.length} services`}
                <Icon name={isExpanded ? "chevronUp" : "chevronDown"} />
              </button>}
              <a className="text-link" href={withBasePath(`/services/${category.id}/`)}>View details<Icon name="arrow" /></a>
            </div>
          </article>;
        })}
      </div> : <div className="service-empty-state"><h2>No matching services</h2><p>Try another search term or choose a different category.</p></div>}
      <p className="directory-disclaimer" id="important-service-notes">Availability depends on eligibility, engagement scope, applicable requirements and capacity. CAA document verification and IRS representation are subject to IRS rules and credentialing; some matters require specialist support.</p>
    </section>
  </>;
}

function ServicesPage() {
  return <>
    <section className="service-banner">
      <div className="service-banner-inner">
        <nav className="service-breadcrumb" aria-label="Breadcrumb"><a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><span aria-current="page">Services</span></nav>
        <div className="service-banner-copy">
          <Eyebrow>Service Directory</Eyebrow>
          <h1>Tax, accounting and advisory services</h1>
          <p>Browse all {serviceCatalog.length} service categories. Each listing includes a brief overview and sample services to help you find the right option.</p>
        </div>
      </div>
    </section>
    <ServiceDirectory />
  </>;
}

function ServiceCategoryPage({ category }) {
  const details = servicePageContent[category.id];
  const process = serviceProcesses[category.group] || serviceProcesses.specialist;
  const relatedServices = details.relatedServiceIds
    .map((id) => serviceCatalog.find((item) => item.id === id))
    .filter(Boolean);
  const commonFaqs = [
    ["What records should I prepare?", "After reviewing your needs, we provide a document checklist tailored to the agreed engagement."],
    ["How are service fees determined?", "Fees depend on the work, complexity, deadlines and records involved. We confirm the scope and fee in a written proposal before work begins."],
  ];

  return <>
    <section className="service-detail-hero">
      <div className="service-detail-hero-inner">
        <nav className="service-detail-breadcrumb" aria-label="Breadcrumb">
          <a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span>
          <a href={withBasePath("/services/")}>Services</a><span aria-hidden="true">›</span>
          <span aria-current="page">{category.title}</span>
        </nav>
        <div className="service-detail-hero-grid">
          <div className="service-detail-hero-copy">
            <Eyebrow>{details.eyebrow}</Eyebrow>
            <h1>{details.heroTitle}</h1>
            <p>{details.heroDescription}</p>
            <div className="service-detail-hero-actions">
              <ButtonLink href={withBasePath("/contact/")}>Book a Consultation</ButtonLink>
              <ButtonLink href={withBasePath("/contact/")} secondary>Request a Quote</ButtonLink>
            </div>
          </div>
          <img className="service-detail-hero-image" src={withBasePath(details.image)} alt={details.imageAlt} fetchPriority="high" />
        </div>
      </div>
    </section>

    <section className="service-overview-section">
      <div className="service-page-container service-overview-grid">
        <article className="service-overview-copy">
          <Eyebrow>Service Overview</Eyebrow>
          <h2>{category.title}</h2>
          {details.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {category.note && <p className="service-detail-note"><Icon name="clipboard" /><span><strong>Important</strong>{category.note}</span></p>}
        </article>
        <aside className="service-at-a-glance">
          <h3><span><Icon name={category.icon} /></span>At a glance</h3>
          <ul>
            {category.services.slice(0, 4).map((service) => <li key={service}><Icon name="check" />{service}</li>)}
          </ul>
          <div className="service-glance-pricing">
            <p>We provide a written fee quote after reviewing your needs and confirming the scope.</p>
            <a href={withBasePath("/pricing/")}>View pricing information <Icon name="arrow" /></a>
          </div>
        </aside>
      </div>
    </section>

    <section className="service-offerings-section">
      <div className="service-page-container">
        <div className="service-offerings-heading">
          <Eyebrow>What We Offer</Eyebrow>
          <h2>Detailed Offerings</h2>
          <p>Each engagement is tailored to your needs. Services may include:</p>
        </div>
        <div className="service-offerings-grid">
          {category.services.slice(0, 6).map((service, index) => <article className="service-offering-card" key={service}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{service}</h3>
            <p>{describeOffering(service)}</p>
          </article>)}
        </div>
        <article className="service-full-list" id="service-list">
          <h3>Services in this area</h3>
          <ul>
            {category.services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </article>
      </div>
    </section>

    <section className="service-fit-process-section">
      <div className="service-page-container service-fit-process-grid">
        <div className="service-ideal-clients">
          <Eyebrow>Who We Serve</Eyebrow>
          <h2>Who This Service Supports</h2>
          <ul>{details.idealClients.map((client) => <li key={client}><Icon name="check" />{client}</li>)}</ul>
        </div>
        <div className="service-process">
          <Eyebrow>Our Process</Eyebrow>
          <h2>How Your Engagement Works</h2>
          <ol>{process.map(([title, description], index) => <li key={title}>
            <span>{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div>
          </li>)}</ol>
        </div>
      </div>
    </section>

    <section className="faq-section service-detail-faq">
      <div className="faq-section-inner">
        <div className="faq-intro">
          <Eyebrow>FAQ</Eyebrow>
          <h2>{details.faqTitle}</h2>
          <a className="text-link" href={withBasePath("/resources/")}>Additional FAQs <Icon name="arrow" /></a>
        </div>
        <div className="faq-list">
          {[...details.faqs, ...commonFaqs].map(([question, answer]) => <details className="faq-item" key={question}>
            <summary>{question}<span className="faq-toggle" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="related-services-section">
      <div className="service-page-container">
        <Eyebrow>Related Services</Eyebrow>
        <h2>Related Services</h2>
        <div className="related-services-grid">
          {relatedServices.map((related) => <article className="related-service-card" key={related.id}>
            <span className="related-service-icon"><Icon name={related.icon} /></span>
            <h3>{related.title}</h3>
            <p>{related.description}</p>
            <a className="text-link" href={withBasePath(`/services/${related.id}/`)}>Learn more <Icon name="arrow" /></a>
          </article>)}
        </div>
      </div>
    </section>
    <section className="bottom-cta service-detail-cta">
      <div className="bottom-cta-copy"><h2>{details.ctaTitle}</h2><p>{details.ctaText}</p></div>
      <div className="bottom-cta-actions">
        <ButtonLink href={withBasePath("/contact/")}>Book a Consultation</ButtonLink>
        <ButtonLink href={withBasePath("/contact/")} secondary>Request a Quote</ButtonLink>
      </div>
    </section>
  </>;
}

function describeOffering(service) {
  const text = service.toLowerCase();
  if (/(itin|w-7|identification document|certificate of accuracy)/.test(text)) {
    return "We review eligibility and documentation requirements, then outline the application steps within the agreed scope.";
  }
  if (/(quickbooks|xero)/.test(text)) {
    return "We configure or use your selected platform based on the agreed accounting workflow and reporting requirements.";
  }
  if (/(weekly|monthly).*bookkeeping/.test(text)) {
    return "Transactions and accounts are reconciled on the agreed schedule, with appropriate financial reports.";
  }
  if (/(reconcil|review|assessment|analysis)/.test(text)) {
    return "We review available records and supporting details to identify relevant findings and follow-up items.";
  }
  if (/(setup|configuration|migration|integration|automation)/.test(text)) {
    return "The work is tailored to your current platforms, workflows and reporting requirements.";
  }
  if (/(forecast|budget|planning|cash.flow|profitability)/.test(text)) {
    return "Financial analysis is tailored to available records and your planning objectives.";
  }
  if (/(prepar|return|filing|report|form|application|tax)/.test(text)) {
    return "Deliverables are prepared from supporting records and reviewed for completeness against applicable requirements.";
  }
  if (/(bookkeep|account|ledger|statement|schedule|tracking)/.test(text)) {
    return "Organized records support reliable financial reporting and informed decisions throughout the year.";
  }
  if (/(payroll|payable|receivable|processing)/.test(text)) {
    return "Recurring work is coordinated with your records, systems and documented responsibilities.";
  }
  return "The scope is tailored to your records and confirmed in writing before work begins.";
}

function PaymentPage() {
  const params = typeof window === "undefined" ? null : new URLSearchParams(window.location.search);
  const requestedPlan = params?.get("plan") || "Bookkeeping subscription";
  const quantity = Math.max(1, Math.min(10, Number(params?.get("quantity") || 1) || 1));
  const isMultiple = params?.get("type") === "subscription";
  const cartItems = params?.get("items");
  const plan = plans.find((item) => item.name === requestedPlan);
  const monthlyEstimate = plan?.monthlyPrice ? plan.monthlyPrice * quantity : null;
  let parsedCartItems = [];
  if (cartItems) {
    try {
      parsedCartItems = JSON.parse(decodeURIComponent(cartItems));
    } catch {
      parsedCartItems = [];
    }
  }
  const cartTotal = parsedCartItems.reduce((total, item) => total + item.monthlyPrice * item.quantity, 0);
  const [paymentMethod, setPaymentMethod] = useState("Credit / Debit Card");
  const [billingStatus, setBillingStatus] = useState("");
  const [billingError, setBillingError] = useState("");

  function handlePaymentDetails(event) {
    event.preventDefault();
    setBillingError("");
    setBillingStatus("");
    const form = new FormData(event.currentTarget);
    const cardholder = String(form.get("cardholder") || "").trim();
    const email = String(form.get("billingEmail") || "").trim();
    const country = String(form.get("country") || "").trim();
    const postalCode = String(form.get("postalCode") || "").trim();

    if (!cardholder || !email || !country || !postalCode) {
      setBillingError("Please complete the cardholder, email, country and postal code fields.");
      return;
    }

    let paymentDetails = "";
    if (paymentMethod === "Credit / Debit Card") {
      const cardNumber = String(form.get("cardNumber") || "").replace(/\D/g, "");
      const expiry = String(form.get("expiry") || "").trim();
      const cvc = String(form.get("cvc") || "").trim();
      if (cardNumber.length < 13 || cardNumber.length > 19) {
        setBillingError("Enter a valid card number.");
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        setBillingError("Enter the expiry date in MM/YY format.");
        return;
      }
      if (!/^\d{3,4}$/.test(cvc)) {
        setBillingError("Enter a valid 3 or 4 digit security code.");
        return;
      }
      paymentDetails = `Card ending: **** ${cardNumber.slice(-4)}\nExpiry: ${expiry}`;
    } else if (paymentMethod === "Bank Transfer") {
      const bankName = String(form.get("bankName") || "").trim();
      const accountName = String(form.get("accountName") || "").trim();
      const accountLastFour = String(form.get("accountLastFour") || "").replace(/\D/g, "");
      if (!bankName || !accountName || accountLastFour.length !== 4) {
        setBillingError("Enter the bank name, account holder name and account last four digits.");
        return;
      }
      paymentDetails = `Bank: ${bankName}\nAccount holder: ${accountName}\nAccount ending: **** ${accountLastFour}`;
    } else if (paymentMethod === "Digital Payment") {
      const digitalProvider = String(form.get("digitalProvider") || "").trim();
      const digitalAccount = String(form.get("digitalAccount") || "").trim();
      if (!digitalProvider || !digitalAccount) {
        setBillingError("Enter the digital payment provider and account identifier.");
        return;
      }
      paymentDetails = `Digital provider: ${digitalProvider}\nAccount identifier: ${digitalAccount}`;
    } else {
      const otherPaymentMethod = String(form.get("otherPaymentMethod") || "").trim();
      if (!otherPaymentMethod) {
        setBillingError("Describe the other payment method.");
        return;
      }
      paymentDetails = `Other payment method: ${otherPaymentMethod}`;
    }

    const emailBody = isMultiple
      ? `I would like to arrange a multiple-subscription payment plan.\n\nBilling name: ${cardholder}\nBilling email: ${email}\nCountry: ${country}\nPostal code: ${postalCode}\nPayment method: ${paymentMethod}\n${paymentDetails}\n\nPlease confirm the final total and send the secure payment link.`
      : `I would like to request ${quantity} x ${requestedPlan}.\n\nBilling name: ${cardholder}\nBilling email: ${email}\nCountry: ${country}\nPostal code: ${postalCode}\nPayment method: ${paymentMethod}\n${paymentDetails}\n\nPlease confirm the final total and send the secure payment link.`;
    const href = `mailto:contact@charteredaccountant.pk?subject=${encodeURIComponent(isMultiple ? "Multiple subscription payment request" : `Payment request - ${requestedPlan}`)}&body=${encodeURIComponent(emailBody)}`;
    setBillingStatus("Billing details verified. Your email app will open to request the secure hosted payment link.");
    window.location.href = href;
  }

  return <>
    <PageHero eyebrow="Secure payment" title="Review and continue securely." description="This website does not collect or store card numbers, passwords or one-time passwords." />
    <section className="section payment-page-layout">
      <div className="payment-order-card">
        <Eyebrow>Payment request</Eyebrow>
        <h2>{isMultiple ? "Multiple subscriptions" : requestedPlan}</h2>
        <dl className="payment-order-summary">
          <div><dt>Quantity</dt><dd>{isMultiple ? "Choose during confirmation" : quantity}</dd></div>
          <div><dt>Billing</dt><dd>Monthly, final fee confirmed in writing</dd></div>
          {isMultiple && parsedCartItems.length ? <div><dt>Subscription cart</dt><dd>{parsedCartItems.map((item) => `${item.quantity} x ${item.name}`).join(", ")}</dd></div> : null}
          {(isMultiple ? cartTotal : monthlyEstimate) ? <div><dt>Starting estimate</dt><dd>${(isMultiple ? cartTotal : monthlyEstimate).toLocaleString()}/month</dd></div> : null}
        </dl>
      </div>
      <div className="payment-checkout-card">
        <h2>Continue to secure payment</h2>
        <div className="saved-payment-methods" id="saved-payment-methods">
          <span className="saved-payment-icon"><Icon name="creditCard" /></span>
          <div>
            <h3>Save credit or debit card</h3>
            <p>Add or manage a card only in the payment provider’s secure checkout.</p>
          </div>
          <a className="saved-payment-link" href="mailto:contact@charteredaccountant.pk?subject=Save%20a%20payment%20method&amp;body=Please%20send%20a%20secure%20payment-method%20link%20that%20allows%20me%20to%20save%20my%20credit%20or%20debit%20card.">Save a card <Icon name="arrow" /></a>
        </div>
        <p>Card payments use the provider’s hosted checkout, where card entry, OTP and 3-D Secure confirmation are handled by the payment provider on the provider’s device.</p>
        <form className="payment-billing-form" onSubmit={handlePaymentDetails}>
          <label>Payment method
            <select value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
              <option>Credit / Debit Card</option>
              <option>Bank Transfer</option>
              <option>Digital Payment</option>
              <option>Other Payment Option</option>
            </select>
          </label>
          <div className="payment-billing-grid">
            <label>Cardholder / billing name
              <input name="cardholder" autoComplete="cc-name" maxLength="120" required />
            </label>
            <label>Billing email
              <input name="billingEmail" type="email" autoComplete="email" maxLength="254" required />
            </label>
            <label>Country / region
              <input name="country" autoComplete="country-name" maxLength="80" required />
            </label>
            <label>Postal code
              <input name="postalCode" autoComplete="postal-code" maxLength="20" required />
            </label>
          </div>
          {paymentMethod === "Credit / Debit Card" ? <>
            <div className="payment-method-fields">
              <label>Card number
                <input name="cardNumber" inputMode="numeric" autoComplete="cc-number" maxLength="19" placeholder="0000 0000 0000 0000" />
              </label>
              <label>Expiry date
                <input name="expiry" inputMode="numeric" autoComplete="cc-exp" maxLength="5" placeholder="MM/YY" />
              </label>
              <label>Security code
                <input name="cvc" type="password" inputMode="numeric" autoComplete="cc-csc" maxLength="4" placeholder="CVV" />
              </label>
            </div>
            <p className="payment-card-notice"><Icon name="lock" /> Card numbers and security codes are used only for this on-page validation and are never emailed or saved by this website. Final payment must still be completed in the payment provider’s hosted checkout.</p>
          </> : null}
          {paymentMethod === "Bank Transfer" ? <div className="payment-method-fields">
            <label>Bank name
              <input name="bankName" maxLength="120" placeholder="Bank name" />
            </label>
            <label>Account holder name
              <input name="accountName" maxLength="120" placeholder="Account holder name" />
            </label>
            <label>Account last four digits
              <input name="accountLastFour" inputMode="numeric" maxLength="4" placeholder="1234" />
            </label>
          </div> : null}
          {paymentMethod === "Digital Payment" ? <div className="payment-method-fields">
            <label>Digital payment provider
              <select name="digitalProvider" defaultValue="">
                <option value="" disabled>Select provider</option>
                <option>PayPal</option>
                <option>Apple Pay</option>
                <option>Google Pay</option>
                <option>Zelle</option>
                <option>Cash App</option>
                <option>Other</option>
              </select>
            </label>
            <label>Account identifier
              <input name="digitalAccount" maxLength="254" placeholder="Email, phone or account ID" />
            </label>
          </div> : null}
          {paymentMethod === "Other Payment Option" ? <div className="payment-method-fields payment-method-fields-single">
            <label>Describe the payment option
              <input name="otherPaymentMethod" maxLength="200" placeholder="Payment method details" />
            </label>
          </div> : null}
          {billingError ? <p className="form-error" role="alert">{billingError}</p> : null}
          {billingStatus ? <p className="payment-status" role="status">{billingStatus}</p> : null}
          <button className="button" type="submit">Request secure payment link <Icon name="arrow" /></button>
        </form>
        <div className="payment-security-list">
          <span><Icon name="lock" /> No card details are entered on this page</span>
          <span><Icon name="check" /> OTP and device confirmation stay on the provider</span>
          <span><Icon name="shield" /> Final payment link is sent after confirmation</span>
        </div>
        <a className="text-link" href={withBasePath("/pricing/")}>Back to pricing <Icon name="arrow" /></a>
      </div>
    </section>
  </>;
}

function PricingPage() {
  const [subscriptionCounts, setSubscriptionCounts] = useState(() => Object.fromEntries(plans.filter((plan) => plan.subscription).map((plan) => [plan.name, 0])));
  const subscriptionPlans = plans.filter((plan) => plan.subscription);
  const selectedSubscriptionPlans = subscriptionPlans.filter((plan) => subscriptionCounts[plan.name] > 0);
  const estimatedSubscriptionTotal = selectedSubscriptionPlans.reduce((total, plan) => total + plan.monthlyPrice * subscriptionCounts[plan.name], 0);
  const cartItemsParam = encodeURIComponent(JSON.stringify(selectedSubscriptionPlans.map((plan) => ({
    name: plan.name,
    quantity: subscriptionCounts[plan.name],
    monthlyPrice: plan.monthlyPrice,
  }))));
  const cartItemCount = selectedSubscriptionPlans.reduce((total, plan) => total + subscriptionCounts[plan.name], 0);
  return <>
    <PageHero eyebrow="Pricing" title="Clear pricing, tailored to your needs." description="Use these sample starting prices as a guide. Your written quote will reflect the work, complexity, deadlines and records involved." />
    <section className="section section-muted">
      <div className="payment-options-panel">
        <div>
          <Eyebrow>Payment options</Eyebrow>
          <h2>Flexible ways to pay</h2>
          <p>Secure credit/debit card, bank transfer and approved digital payment options can be arranged before work begins.</p>
        </div>
        <div className="payment-method-list" aria-label="Available payment methods">
          <span>Credit / Debit Card</span>
          <span>Bank Transfer</span>
          <span>Digital Payment</span>
          <span>Other Options</span>
        </div>
      </div>
      <div className="subscription-summary" aria-live="polite">
        <div className="subscription-cart-heading">
          <span className="subscription-cart-icon"><Icon name="cart" /></span>
          <div>
            <strong>Subscription cart</strong>
            <p>{cartItemCount === 0 ? "Use + to add bookkeeping subscriptions." : `${cartItemCount} subscription${cartItemCount === 1 ? "" : "s"} selected`}</p>
          </div>
        </div>
        <strong className="subscription-total">Starting estimate: ${estimatedSubscriptionTotal.toLocaleString()}/month</strong>
        <button className="subscription-add-all" type="button" onClick={() => setSubscriptionCounts((current) => Object.fromEntries(Object.keys(current).map((name) => [name, 1])))}>
          <Icon name="plus" /><span>Add all subscriptions</span>
        </button>
        <a className={`button${cartItemCount === 0 ? " is-disabled" : ""}`} href={cartItemCount === 0 ? undefined : withBasePath(`/payment/?type=subscription&items=${cartItemsParam}`)} aria-disabled={cartItemCount === 0 ? "true" : undefined}>Request subscription cart <Icon name="arrow" /></a>
      </div>
      <div className="pricing-grid">{plans.map((plan) => {
        const count = plan.subscription ? subscriptionCounts[plan.name] : 1;
        return <article className="price-card" key={plan.name}>
          <span className="price-label">{plan.subscription ? "Monthly subscription" : "Starting at"}</span>
          <h2>{plan.name}</h2>
          <strong className="price">{plan.price}</strong>
          <p>{plan.description}</p>
          {plan.subscription ? <div className="subscription-quantity">
            <span>Subscriptions</span>
            <div className="subscription-stepper" aria-label={`Number of ${plan.name} subscriptions`}>
              <button type="button" aria-label={`Remove one ${plan.name} subscription`} disabled={count === 0} onClick={() => setSubscriptionCounts((current) => ({ ...current, [plan.name]: Math.max(0, current[plan.name] - 1) }))}>−</button>
              <strong aria-live="polite">{count}</strong>
              <button type="button" aria-label={`Add one ${plan.name} subscription`} disabled={count === 10} onClick={() => setSubscriptionCounts((current) => ({ ...current, [plan.name]: Math.min(10, current[plan.name] + 1) }))}>+</button>
            </div>
          </div> : null}
          {plan.subscription ? <a className="button" href={withBasePath(`/payment/?plan=${encodeURIComponent(plan.name)}&quantity=${count}`)}>Request this plan <Icon name="arrow" /></a> : <ButtonLink href={withBasePath("/contact/")} secondary>Request a quote</ButtonLink>}
        </article>;
      })}</div>
      <p className="small-note price-disclaimer">Prices are illustrative starting estimates in U.S. dollars, not binding offers. We’ll confirm your final fee and accepted payment method in a written proposal. Government fees, if any, are separate.</p>
    </section>
    <section className="section"><div className="center-heading"><Eyebrow>How pricing works</Eyebrow><h2>Know the scope before work begins</h2></div><div className="steps-grid">{steps.slice(1, 4).map(([title, text], index) => <article className="step-card" key={title}><span className="step-number">{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <Callout />
  </>;
}

function ResourcesPage() {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All topics");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    requestResourceApi("/api/resources")
      .then(({ resources: published }) => {
        if (active) {
          setEntries(published);
          setIsLoading(false);
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load published resources.");
          setIsLoading(false);
        }
      });
    return () => { active = false; };
  }, []);

  const categoryCounts = resourceCategories.reduce((counts, category) => ({
    ...counts,
    [category]: entries.filter((entry) => entry.category === category).length,
  }), {});
  const matchingEntries = entries.filter((entry) => {
    const matchesCategory = activeCategory === "All topics" || entry.category === activeCategory;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${entry.title} ${entry.summary} ${entry.body}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return <>
    <section className="resource-banner">
      <div className="resource-banner-inner">
        <nav className="resource-breadcrumb" aria-label="Breadcrumb"><a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><span>Resources</span></nav>
        <div className="resource-banner-copy">
          <Eyebrow>Resource Center</Eyebrow>
          <h1>Practical Guides on U.S.<br />Tax and Accounting</h1>
          <p>Plain-language explanations of common tax, ITIN, bookkeeping, payroll and compliance topics for individuals and businesses.</p>
        </div>
      </div>
    </section>
    <section className="resource-library">
      <div className="resource-library-layout">
        <aside className="resource-sidebar" aria-label="Resource filters">
          <label className="resource-search-label" htmlFor="resource-search">Search resources</label>
          <div className="resource-search">
            <Icon name="search" />
            <input id="resource-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="e.g. ITIN, Form 5472" />
          </div>
          <h2>Categories</h2>
          <ul className="resource-category-list">
            <li><button type="button" className={activeCategory === "All topics" ? "is-active" : ""} aria-pressed={activeCategory === "All topics"} onClick={() => setActiveCategory("All topics")}><span>All topics</span><span>{entries.length}</span></button></li>
            {resourceCategories.map((category) => <li key={category}><button type="button" className={activeCategory === category ? "is-active" : ""} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}><span>{category}</span><span>{categoryCounts[category]}</span></button></li>)}
          </ul>
        </aside>
        <div className="resource-results">
          <div className="resource-results-toolbar"><p>{isLoading ? "Loading resources…" : `${matchingEntries.length} ${matchingEntries.length === 1 ? "resource" : "resources"}`}</p></div>
          {error && <p className="resource-feedback is-error" role="alert">{error}</p>}
          {isLoading ? <p className="resource-empty">Loading saved resources…</p> : matchingEntries.length ? <div className="resource-results-grid">
            {matchingEntries.map((entry) => {
              const readMinutes = Math.max(1, Math.ceil(entry.body.trim().split(/\s+/).filter(Boolean).length / 220));
              return <article className="resource-card" key={entry.id}>
                {entry.image && <img className="resource-card-image" src={withBasePath(entry.image)} alt={entry.imageAlt || entry.title} />}
                <div className="resource-card-meta"><span className="resource-category-tag">{entry.category}</span><span><Icon name="clock" />{readMinutes} min read</span></div>
                <h2>{entry.title}</h2>
                <p>{entry.summary}</p>
                <details className="resource-card-details">
                  <summary>Read resource <Icon name="arrow" /></summary>
                  <div className="resource-card-body">{entry.body}</div>
                </details>
              </article>;
            })}
          </div> : <div className="resource-empty">
            <span className="icon-box"><Icon name={search || activeCategory !== "All topics" ? "search" : "clipboard"} /></span>
            <h2>{entries.length ? "No matching resources" : "No resources published yet"}</h2>
            <p>{entries.length ? "Try another search or choose a different category." : "New guides will appear here when they are published."}</p>
          </div>}
          <p className="resource-disclaimer"><Icon name="warning" /><span><strong>General information only</strong>Resource content is for general informational purposes and is not tax, legal, or accounting advice. Review it against current IRS and state guidance before publication or reliance.</span></p>
        </div>
      </div>
    </section>
    <section className="bottom-cta resource-cta">
      <div className="bottom-cta-copy"><h2>Have a question about your situation?</h2><p>Resources are general. A consultation addresses your specific facts.</p></div>
      <div className="bottom-cta-actions"><ButtonLink href={withBasePath("/contact/")}>Book a consultation</ButtonLink><ButtonLink href={withBasePath("/contact/")} secondary>Request a quote</ButtonLink></div>
    </section>
  </>;
}

function emptyResourceDraft() {
  return { title: "", category: "", summary: "", body: "", image: "", imageAlt: "", status: "draft" };
}

function ResourceAdminPage() {
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [entries, setEntries] = useState([]);
  const [draft, setDraft] = useState(emptyResourceDraft);
  const [selectedImage, setSelectedImage] = useState(null);
  const [editingId, setEditingId] = useState("");
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let active = true;
    requestResourceApi("/api/owner/session")
      .then(async ({ authenticated }) => {
        if (!active) return;
        if (authenticated) {
          setIsAuthenticated(true);
          const result = await requestResourceApi("/api/owner/resources");
          if (active) setEntries(result.resources);
        }
      })
      .catch((sessionError) => {
        if (active) setError(sessionError instanceof Error ? sessionError.message : "Could not check the owner session.");
      })
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });
    return () => { active = false; };
  }, []);

  function startNewResource() {
    setEditingId("");
    setDraft(emptyResourceDraft());
    setSelectedImage(null);
    setError("");
    setStatus("");
    setIsEditorOpen(true);
  }

  function startEditingResource(entry) {
    setEditingId(entry.id);
    setDraft({
      title: entry.title,
      category: entry.category,
      summary: entry.summary,
      body: entry.body,
      image: entry.image || "",
      imageAlt: entry.imageAlt || entry.title,
      status: entry.status,
    });
    setSelectedImage(null);
    setError("");
    setStatus("");
    setIsEditorOpen(true);
  }

  async function handleLogin(event) {
    event.preventDefault();
    setLoginError("");
    setError("");
    try {
      await requestResourceApi("/api/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      setPassword("");
      setIsAuthenticated(true);
      const result = await requestResourceApi("/api/owner/resources");
      setEntries(result.resources);
    } catch (loginRequestError) {
      setIsAuthenticated(false);
      setLoginError(loginRequestError instanceof Error ? loginRequestError.message : "Could not sign in.");
    }
  }

  async function handleLogout() {
    setError("");
    try {
      await requestResourceApi("/api/owner/logout", { method: "POST" });
      setIsAuthenticated(false);
      setEntries([]);
      setIsEditorOpen(false);
      setStatus("");
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "Could not sign out.");
    }
  }

  async function handleSaveResource(event) {
    event.preventDefault();
    setError("");
    setStatus("");
    if (selectedImage && selectedImage.size > 5 * 1024 * 1024) {
      setError("Choose an image smaller than 5 MB.");
      return;
    }
    if (selectedImage && !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(selectedImage.type)) {
      setError("Choose a JPG, PNG, WebP, or GIF image.");
      return;
    }
    setIsSaving(true);
    try {
      const image = selectedImage ? await readImageFile(selectedImage) : draft.image;
      const payload = { ...draft, image, imageAlt: draft.imageAlt.trim() || draft.title.trim() };
      const result = await requestResourceApi(editingId ? `/api/owner/resources/${editingId}` : "/api/owner/resources", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setEntries((currentEntries) => [result.resource, ...currentEntries.filter((entry) => entry.id !== result.resource.id)]);
      setDraft(emptyResourceDraft());
      setSelectedImage(null);
      setEditingId("");
      setIsEditorOpen(false);
      setStatus(payload.status === "published" ? "Resource published." : "Draft saved.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save the resource.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteResource(entry) {
    if (!window.confirm(`Permanently delete “${entry.title}”?`)) return;
    setError("");
    setStatus("");
    try {
      await requestResourceApi(`/api/owner/resources/${entry.id}`, { method: "DELETE" });
      setEntries((currentEntries) => currentEntries.filter((item) => item.id !== entry.id));
      if (editingId === entry.id) setIsEditorOpen(false);
      setStatus("Resource deleted.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the resource.");
    }
  }

  return <>
    <section className="resource-banner">
      <div className="resource-banner-inner">
        <nav className="resource-breadcrumb" aria-label="Breadcrumb"><a href={withBasePath("/")}>Home</a><span aria-hidden="true">›</span><a href={withBasePath("/resources/")}>Resources</a><span aria-hidden="true">›</span><span>Owner</span></nav>
        <div className="resource-banner-copy"><Eyebrow>Private owner area</Eyebrow><h1>Resource manager</h1><p>Create, edit, publish, unpublish, or remove resources from your library.</p></div>
      </div>
    </section>
    <section className="owner-dashboard-section">
      {isCheckingSession ? <p className="resource-empty">Checking owner access…</p> : !isAuthenticated ? <form className="owner-login-card" onSubmit={handleLogin}>
        <span className="icon-box"><Icon name="lock" /></span>
        <Eyebrow>Owner sign in</Eyebrow>
        <h2>Manage your resources</h2>
        <p>Sign in with the owner credentials configured on the website server.</p>
        {error && <p className="resource-feedback is-error" role="alert">{error}</p>}
        {loginError && <p className="resource-feedback is-error" role="alert">{loginError}</p>}
        <label>Email or username<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>
        <button className="button" type="submit">Sign in<Icon name="arrow" /></button>
      </form> : <div className="owner-dashboard">
        <div className="owner-dashboard-heading">
          <div><Eyebrow>Owner dashboard</Eyebrow><h2>Manage resources</h2><p>Only published resources appear on the public Resources page.</p></div>
          <div className="owner-dashboard-actions"><button className="button" type="button" onClick={startNewResource}>Create resource<Icon name="arrow" /></button><button className="button button-secondary" type="button" onClick={handleLogout}>Sign out</button></div>
        </div>
        {error && <p className="resource-feedback is-error" role="alert">{error}</p>}
        {status && <p className="resource-feedback" role="status">{status}</p>}
        {isEditorOpen && <form className="resource-form owner-resource-form" onSubmit={handleSaveResource}>
          <div className="resource-form-heading"><Eyebrow>{editingId ? "Edit resource" : "New resource"}</Eyebrow><h2>{editingId ? "Update your guide" : "Write a new guide"}</h2><p>Save as a draft or publish it to the public Resources page.</p></div>
          <label>Title<input name="title" value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} maxLength="120" required /></label>
          <label>Category<select name="category" value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} required><option value="" disabled>Select a category</option>{resourceCategories.map((category) => <option value={category} key={category}>{category}</option>)}</select></label>
          <label>Short description<textarea name="summary" rows="2" value={draft.summary} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} maxLength="240" required /></label>
          <label>Article text<textarea name="body" rows="10" value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} maxLength="200000" required /></label>
          <label>Cover image <span className="resource-optional">(optional — JPG, PNG, WebP, or GIF, up to 5 MB)</span><input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => { setSelectedImage(event.target.files?.[0] || null); setError(""); }} /></label>
          <label>Image description <span className="resource-optional">(optional)</span><input name="imageAlt" value={draft.imageAlt} onChange={(event) => setDraft({ ...draft, imageAlt: event.target.value })} maxLength="160" placeholder="Describe the image for screen readers" /></label>
          {draft.image && !selectedImage && <div className="owner-current-image"><img src={withBasePath(draft.image)} alt={draft.imageAlt || draft.title} /><button className="resource-delete-button" type="button" onClick={() => setDraft({ ...draft, image: "", imageAlt: "" })}>Remove current image</button></div>}
          {selectedImage && <p className="resource-selected-image">Selected image: {selectedImage.name}</p>}
          <label>Publication status<select name="status" value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value })}><option value="draft">Draft — not public</option><option value="published">Published — visible to everyone</option></select></label>
          <div className="resource-form-actions"><button className="button" type="submit" disabled={isSaving}>{isSaving ? "Saving…" : draft.status === "published" ? "Save and publish" : "Save draft"}<Icon name="arrow" /></button><button className="button button-secondary" type="button" onClick={() => { setIsEditorOpen(false); setError(""); }}>Cancel</button></div>
        </form>}
        <div className="owner-resource-list-heading"><h3>Your resources</h3><span>{entries.length} total</span></div>
        {entries.length ? <div className="owner-resource-list">{entries.map((entry) => <article className="owner-resource-row" key={entry.id}>
          {entry.image && <img src={withBasePath(entry.image)} alt={entry.imageAlt || entry.title} />}
          <div className="owner-resource-info"><span className={`owner-resource-status${entry.status === "published" ? " is-published" : ""}`}>{entry.status === "published" ? "Published" : "Draft"}</span><h3>{entry.title}</h3><p>{entry.category} · Updated {new Date(entry.updatedAt).toLocaleDateString()}</p></div>
          <div className="owner-resource-actions"><button className="text-link" type="button" onClick={() => startEditingResource(entry)}>Edit</button><button className="resource-delete-button" type="button" onClick={() => handleDeleteResource(entry)}>Delete</button></div>
        </article>)}</div> : <p className="resource-empty owner-empty">No resources yet. Create a draft or publish your first guide.</p>}
      </div>}
    </section>
  </>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [emailDraft, setEmailDraft] = useState("");
  const offices = [
    { region: "Pakistan, HQ", city: "Lahore", address: "248-E, Johar Town, Lahore", phones: ["+92 333 4175209", "+92 321 4555766", "+92 321 6310281"] },
    { region: "Pakistan", city: "Islamabad", address: "Blue Area, Islamabad", phones: ["+92 321 6994421", "+92 307 6723667", "+92 333 4175209"] },
    { region: "Pakistan", city: "Okara", address: "House No. 6, Main Road, Block X, Govt Colony, Okara", phones: ["+92 322 6932185", "+92 321 6994421", "+92 323 8215555"] },
    { region: "United Kingdom", city: "London", address: "Stratton Financial Consultants Ltd", phones: ["+44 7448 695336", "+92 333 4175209"] },
  ];
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const need = String(formData.get("need") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!name || !email || !need || !message) {
      setError("Complete each field so your email draft includes the details we need.");
      return;
    }
    const subject = encodeURIComponent(`Website inquiry: ${need}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSupport requested: ${need}\n\n${message}`);
    setEmailDraft(`mailto:contact@charteredaccountant.pk?subject=${subject}&body=${body}`);
    setError("");
    setSubmitted(true);
  }
  return <>
    <PageHero eyebrow="Contact us" title="Let’s talk about how we can help." description="Tell us a little about your tax or accounting needs so we can prepare for an initial conversation." />
    <section className="section contact-layout">
      <div className="contact-intro"><Eyebrow>Start a conversation</Eyebrow><h2>Tell us what you need</h2><p>Whether you need help with an ITIN, a tax return, monthly bookkeeping, or business compliance, we’ll help you identify the next step.</p><p className="contact-email">Email us directly: <a href="mailto:contact@charteredaccountant.pk">contact@charteredaccountant.pk</a></p><p className="contact-phone">Call us: <a href="tel:+14319065747">+1 (431) 906-5747</a></p><div className="contact-promise"><span className="icon-box"><Icon name="lock" /></span><p>Do not include Social Security numbers, tax documents, or other sensitive information in this form. If needed, we’ll arrange a secure way to share documents.</p></div></div>
      <form className="contact-form" onSubmit={handleSubmit}>
        {submitted ? <div className="form-message" role="status"><h2>Your inquiry is ready.</h2><p><a className="text-link" href={emailDraft}>Open your email app to review and send it.</a> It is sent only after you press Send. This website does not store the form contents.</p></div> : <>
          <label>Your name<input name="name" autoComplete="name" maxLength="120" required /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength="254" required /></label>
          <label>What type of support do you need?<select name="need" defaultValue="" required><option value="" disabled>Select a service</option><option>Tax preparation</option><option>Bookkeeping and accounting</option><option>Payroll</option><option>ITIN and CAA services</option><option>Business compliance</option><option>Other</option></select></label>
          <label>Tell us a little about your needs<textarea name="message" rows="4" maxLength="2000" required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button" type="submit">Submit inquiry <Icon name="arrow" /></button>
          <p className="small-note">Submitting prepares an email draft. The message is sent only if you press Send in your email app; this website does not store it. Do not include sensitive tax information.</p>
        </>}
      </form>
    </section>
    <section className="contact-offices-section">
      <div className="contact-offices-inner">
        <div className="contact-offices-heading"><Eyebrow>Find us</Eyebrow><h2>Our offices</h2></div>
        <div className="contact-offices-grid">
          {offices.map((office) => <article className="contact-office-card" key={office.city}>
            <p className="contact-office-region"><Icon name="pin" />{office.region}</p>
            <h3>{office.city}</h3>
            <a className="contact-office-address" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${office.address}, ${office.city}, ${office.region}`)}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${office.city} office in Google Maps`}>{office.address}<Icon name="arrow" /></a>
            <ul>{office.phones.map((phone) => <li key={phone}><Icon name="phone" /><a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  </>;
}

function LegalSection({ title, children }) {
  return <section className="legal-copy-section"><h2>{title}</h2>{children}</section>;
}

function PrivacyPage() {
  return <>
    <PageHero eyebrow="Privacy" title="Privacy Policy" description="How this website handles information, email inquiries and owner-only publishing." />
    <section className="section legal-copy">
      <article className="legal-copy-inner">
        <p><strong>Effective date:</strong> November 16, 2026</p>
        <LegalSection title="Information you choose to send">
          <p>The contact form prepares an email in your email application. This website does not transmit or store the form fields. If you choose to send the email, your email provider and ours will handle and retain that message under their own practices. You can also contact us at <a href="mailto:contact@charteredaccountant.pk">contact@charteredaccountant.pk</a>.</p>
          <p>Please do not send Social Security numbers, tax returns, identity documents, or other sensitive information through ordinary email or the website. We will arrange an appropriate document-sharing method if one is needed.</p>
        </LegalSection>
        <LegalSection title="Owner resource manager">
          <p>The private resource manager uses a necessary, HTTP-only session cookie to keep an authorized owner signed in. The session expires after 12 hours. Resource drafts and published materials are stored on the website server; drafts are not shown in the public resource library.</p>
        </LegalSection>
        <LegalSection title="Website use and third-party services">
          <p>Resource searches and category filters run in your browser. Some site images are delivered by Unsplash, so your browser may send technical connection information to that provider when loading those images. If you send an email, the email providers involved process the message.</p>
          <p>This website does not currently use advertising or analytics trackers. Hosting providers may process technical information needed to deliver and protect the site.</p>
        </LegalSection>
        <LegalSection title="Your choices and questions">
          <p>Because this website does not store contact-form submissions, use your email provider to manage a message you have sent. For questions about this notice or information you have emailed us, contact <a href="mailto:contact@charteredaccountant.pk">contact@charteredaccountant.pk</a>.</p>
        </LegalSection>
        <LegalSection title="Updates">
          <p>This notice may be updated when website features or information practices change. The effective date above identifies the current version.</p>
        </LegalSection>
      </article>
    </section>
  </>;
}

function TermsPage() {
  return <>
    <PageHero eyebrow="Website information" title="Terms of Service" description="Important information about using the AMCO Consultants website." />
    <section className="section legal-copy">
      <article className="legal-copy-inner">
        <p><strong>Effective date:</strong> November 16, 2026</p>
        <LegalSection title="Website information is general">
          <p>Website content is for general informational purposes only. It is not tax, legal, accounting, audit, investment, or other professional advice and it may not reflect current rules or your specific circumstances. Verify requirements with the relevant government agency or a qualified professional.</p>
        </LegalSection>
        <LegalSection title="Services and client relationships">
          <p>Descriptions of services, sample prices and consultation links are informational and are not an offer or guarantee of service. An engagement begins only after AMCO Consultants accepts the work and both parties agree to a written engagement that defines scope, fees, responsibilities and timing. That engagement governs the professional services.</p>
          <p>Eligibility and outcomes for tax filings, ITIN applications and other submissions are determined by the applicable government agencies. No outcome is guaranteed. CAA authorization belongs to the individual Certifying Acceptance Agent; AMCO Consultants is not affiliated with or endorsed by the IRS or any government agency.</p>
        </LegalSection>
        <LegalSection title="Contact and sensitive information">
          <p>The website contact form prepares an email draft for you to review and send. It does not submit the message automatically. Do not include Social Security numbers, tax returns, identity documents, passwords, or other sensitive information in the form or ordinary email. A secure sharing method can be discussed if needed.</p>
        </LegalSection>
        <LegalSection title="Use of this website">
          <p>Use the site lawfully and do not attempt to disrupt its operation, bypass access controls, or access the private resource manager without authorization. Website text, branding and design belong to AMCO Consultants or their respective licensors and may not be reproduced or used in a way that suggests endorsement without permission.</p>
          <p>Links and images hosted by other services are provided for convenience or illustration. Those services have their own terms and privacy practices; their inclusion does not imply endorsement.</p>
        </LegalSection>
        <LegalSection title="Availability and questions">
          <p>We work to keep the website accurate and available, but do not promise uninterrupted access or that every page is free of errors. These website terms do not replace a signed client engagement or rights that cannot be limited by law.</p>
          <p>Questions about these terms may be sent to <a href="mailto:contact@charteredaccountant.pk">contact@charteredaccountant.pk</a>.</p>
        </LegalSection>
      </article>
    </section>
  </>;
}

function NotFoundPage() {
  return <>
    <PageHero eyebrow="404 — Page not found" title="We couldn’t find that page." description="The link may be outdated, or the address may have been entered incorrectly." />
    <section className="section not-found-section">
      <h2>Let’s get you back on track.</h2>
      <div className="button-row">
        <ButtonLink href={withBasePath("/")}>Return home</ButtonLink>
        <ButtonLink href={withBasePath("/services/")} secondary>Explore services</ButtonLink>
      </div>
    </section>
  </>;
}

function ProcessSection({ compact = false }) {
  return <section className={`section process-section ${compact ? "process-compact" : ""}`}><div className="center-heading"><Eyebrow>How it works</Eyebrow><h2>A clear path from first conversation to ongoing support</h2></div><div className="steps-grid">{steps.map(([title, text], index) => <article className="step-card" key={title}><span className="step-number">{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>;
}

function Callout() {
  return <section className="bottom-cta">
    <div className="bottom-cta-copy">
      <h2>Get clear support for your tax and accounting needs.</h2>
      <p>Tell us what you need and we’ll recommend a practical scope of services.</p>
    </div>
    <div className="bottom-cta-actions">
      <ButtonLink href={withBasePath("/contact/")}>Book a consultation</ButtonLink>
      <ButtonLink href={withBasePath("/contact/")} secondary>Request a quote</ButtonLink>
    </div>
  </section>;
}

function FooterColumn({ title, links }) {
  return <nav className="footer-column" aria-label={title}>
    <h2>{title}</h2>
    <ul>{links.map(([label, href]) => <li key={label}>{href
      ? <a href={withBasePath(href)}>{label}</a>
      : <span aria-disabled="true" title="This page is not available yet">{label}</span>}</li>)}</ul>
  </nav>;
}

function Footer() {
  const serviceLinks = [
    ["Tax Preparation", "/services/individual-tax/"],
    ["Bookkeeping", "/services/bookkeeping/"],
    ["Payroll", "/services/payroll/"],
    ["ITIN & CAA Services", "/services/itin-caa/"],
    ["Business Compliance", "/services/business-compliance/"],
    ["CPA Outsourcing", "/services/cpa-outsourcing/"],
    ["All services", "/services/"],
  ];
  const companyLinks = [
    ["About Us", "/about/"],
    ["Industries", "/industries/"],
    ["Pricing", "/pricing/"],
    ["Resources", "/resources/"],
    ["FAQ", "/#faqs"],
    ["Contact", "/contact/"],
  ];
  const legalLinks = [
    ["Privacy policy", "/privacy/"],
    ["Terms of service", "/terms/"],
    ["Disclaimer", "/services/#important-service-notes"],
  ];
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-block">
        <a className="brand footer-brand" href={withBasePath("/")} aria-label="AMCO Consultants home"><Mark /></a>
        <p>Professional tax, bookkeeping, payroll and business compliance services for individuals, entrepreneurs and growing businesses.</p>
        <p className="footer-tagline">Your trusted partner for U.S. tax and accounting solutions.</p>
      </div>
      <FooterColumn title="Services" links={serviceLinks} />
      <FooterColumn title="Company" links={companyLinks} />
      <FooterColumn title="Legal" links={legalLinks} />
      <div className="footer-column footer-contact">
        <h2>Contact</h2>
        <div className="footer-contact-item"><Icon name="phone" /><div><strong>Phone</strong><em><a href="tel:+14319065747">+1 (431) 906-5747</a></em></div></div>
        <div className="footer-contact-item"><Icon name="mail" /><div><strong>Email</strong><em><a href="mailto:contact@charteredaccountant.pk">contact@charteredaccountant.pk</a></em></div></div>
        <a className="button footer-associate-button" href={withBasePath("/arslan-mohsan-and-co/")}>Arslan Mohsan &amp; Co. <Icon name="arrow" /></a>
      </div>
    </div>
    <div className="footer-legal">
      <p id="footer-disclaimer">CAA authorization belongs to the individual Certifying Acceptance Agent and does not grant unrestricted authority to represent taxpayers before the IRS. AMCO Consultants is not affiliated with or endorsed by the IRS or any government agency. We do not provide legal, audit, attest, or investment advisory services. See our <a href={withBasePath("/services/#important-service-notes")}>service information</a> for details.</p>
      <span>© {new Date().getFullYear()} AMCO Consultants. All rights reserved.</span>
    </div>
  </footer>;
}

export default function App({ pageId = "home" }) {
  const profile = leadershipProfiles.find((item) => item.pageId === pageId);
  const serviceCategory = serviceCatalog.find((item) => `service-${item.id}` === pageId);
  const industry = industryCategories.find((item) => `industry-${item.id}` === pageId);
  const content = {
    home: <HomePage />,
    about: <AboutPage />,
    arslanMohsan: <ArslanMohsanPage />,
    industries: <IndustriesPage />,
    services: <ServicesPage />,
    pricing: <PricingPage />,
    payment: <PaymentPage />,
    resources: <ResourcesPage />,
    resourceAdmin: <ResourceAdminPage />,
    contact: <ContactPage />,
    privacy: <PrivacyPage />,
    terms: <TermsPage />,
    notFound: <NotFoundPage />,
  }[pageId] || (profile
    ? <LeadershipProfilePage profile={profile} />
    : serviceCategory
      ? <ServiceCategoryPage category={serviceCategory} />
      : industry
        ? <IndustryDetailPage industry={industry} />
        : <HomePage />);
  const page = pages[pageId] || pages.home;
  const schema = profile ? {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    description: profile.description,
    worksFor: { "@type": "Organization", name: "AMCO Consultants" },
  } : serviceCategory ? {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceCategory.title,
    description: serviceCategory.description,
    provider: { "@type": "Organization", name: "AMCO Consultants" },
    areaServed: "United States",
  } : industry ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: industry.heroDescription,
    isPartOf: { "@type": "WebSite", name: "AMCO Consultants" },
  } : pageId === "privacy" || pageId === "terms" || pageId === "notFound" ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    isPartOf: { "@type": "WebSite", name: "AMCO Consultants" },
  } : {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: "AMCO Consultants",
    description: page.description,
    areaServed: "United States",
    availableLanguage: "English",
    serviceType: ["Tax preparation", "Bookkeeping", "Payroll support", "ITIN assistance", "Business compliance"],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <Header current={industry ? "industries" : pageId} />
    <main>{content}</main>
    <Footer />
  </>;
}
