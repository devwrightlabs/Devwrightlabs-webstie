export type ProductTrack = "flagship" | "services";

export type ProductAccent = "teal" | "amber" | "coral" | "forest" | "ocean" | "slate";

export interface Product {
  slug: string;
  legacySlugs?: string[];
  name: string;
  track: ProductTrack;
  shortTag: string;
  category: string;
  statusLabel: string;
  statusTone: "live" | "preview" | "open";
  liveUrl?: string;
  ctaLabel: string;
  keyFact: string;
  accent: ProductAccent;
  iconKey: "server" | "credit-card" | "shopping-bag" | "briefcase" | "shield" | "globe";
  tagline: string;
  summary: string;
  liveNowNote: string;
  repoName?: string;
  highlights: string[];
  architecture: string[];
  positioningNote?: string;
}

export interface StudioLane {
  num: string;
  id: string;
  badge: string;
  name: string;
  description: string;
  deliverables: string[];
  ctaText: string;
  ctaHref: string;
}

export interface CraftPrinciple {
  num: string;
  title: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChangelogEntry {
  id: string;
  date: string;
  category: "Flagship Apps" | "Payments & Commerce" | "Intelligence & Shield" | "Studio";
  product: string;
  productSlug?: string;
  title: string;
  summary: string;
  details: string[];
}

export const CONTACT_EMAIL = "devwrightlabs@gmail.com";

export const PRODUCTS: Product[] = [
  {
    slug: "cherri-hosting",
    name: "Cherri Hosting",
    track: "flagship",
    shortTag: "Pi Flagship · Hosting",
    category: "Managed Hosting & Developer Platform",
    statusLabel: "Live Preview",
    statusTone: "preview",
    liveUrl: "https://cherri-hosting-app.pages.dev",
    ctaLabel: "Open Cherri Hosting",
    keyFact: "Edge + IPFS · One-click rollbacks",
    accent: "teal",
    iconKey: "server",
    tagline: "Managed hosting & developer platform built for Pi apps.",
    summary:
      "Deploy static sites and Pi Browser apps with Cloudflare edge delivery, IPFS content-addressed storage, isolated databases, and instant rollbacks.",
    liveNowNote:
      "Interactive preview is live now on Cloudflare Pages so you can explore the deployment flow, pricing tiers, and developer dashboard.",
    repoName: "devwrightlabs/Cherri-hosting",
    highlights: [
      "Static site and Pi Browser app deployments with edge routing and IPFS pinning",
      "Isolated per-tenant storage, environment variables, and full deployment timelines",
      "One-click template gallery, App Studio export support, and instant rollbacks",
      "Official Pi Auth sign-in only — zero passwords or third-party OAuth required",
    ],
    architecture: [
      "Cloudflare Pages + R2 immutable asset prefixes with isolated D1 databases",
      "IPFS content-addressed storage readiness and .pi domain routing checks",
      "Phone-native mobile interface designed for 375–430px Pi Browser screens",
    ],
  },
  {
    slug: "pegpay",
    legacySlugs: ["pi-gateway"],
    name: "PegPay",
    track: "flagship",
    shortTag: "Pi Flagship · Payments SaaS",
    category: "Dollar-Pegged Pi Payment Rails",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://pi-gateway-app.pages.dev",
    ctaLabel: "Open PegPay",
    keyFact: "1% platform fee · Pro paid in Pi",
    accent: "amber",
    iconKey: "credit-card",
    tagline: "Dollar-pegged Pi payment rails & offline-verified POS receipts.",
    summary:
      "A non-custodial SaaS developer tool that prices checkout in USD, locks the live median Pi exchange rate with a 2% quote buffer, and issues offline-verifiable POS receipts.",
    liveNowNote:
      "Live on Cloudflare Pages & Workers with D1 migrations, live Ed25519 receipt signing, POS terminal, checkout flow, and Pi Auth sign-in.",
    repoName: "devwrightlabs/Pi-Gateway",
    highlights: [
      "Live median Pi price from Gate.io, OKX, and Bitget with single-use quote locks",
      "Upfront 1% platform fee on completed payments and optional Pro plan billed in Pi",
      "Offline-verified Ed25519 POS receipts for in-person retail and market checkout",
      "HMAC-signed webhooks with replay protection and isolated per-merchant keys",
    ],
    architecture: [
      "All money math computed in integer stroops — zero floating-point rounding drift",
      "Cloudflare Workers, D1 conditional quote locking, and scheduled webhook delivery",
      "Drop-in browser SDK (/sdk/v1/pipeg.js) with strict PiNet CSP headers",
    ],
    positioningNote:
      "PegPay is a non-custodial SaaS developer tool. DevWright Labs is not a bank, exchange, or money transmitter, never holds customer funds, and never asks for wallet passphrases.",
  },
  {
    slug: "bazaarnet",
    legacySlugs: ["pi-bazaar"],
    name: "BazaarNet",
    track: "flagship",
    shortTag: "Pi Flagship · Marketplace",
    category: "Local & Global P2P Marketplace",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://pibazaar-j7v.pages.dev",
    ctaLabel: "Open BazaarNet",
    keyFact: "Local & Global P2P · Pi Native",
    accent: "coral",
    iconKey: "shopping-bag",
    tagline: "Local & global peer-to-peer marketplace built for Pi commerce.",
    summary:
      "Buy and sell physical and digital goods directly with Pioneers using photo-first mobile discovery, category filters, seller profiles, and Pi-native checkout.",
    liveNowNote:
      "Live on Cloudflare Pages with mobile discovery, category browsing, and official Pi Auth sign-in.",
    repoName: "devwrightlabs/PiBazaar",
    highlights: [
      "Photo-first listing feed designed for fast browsing on iPhone and Pi Browser",
      "Physical goods, digital products, and local pickup or global shipping options",
      "Seller storefront profiles, saved favorites, order tracking, and support center",
      "Official Pi Auth sign-in with zero email, password, or third-party logins",
    ],
    architecture: [
      "React + TypeScript mobile-first PWA deployed on Cloudflare Pages",
      "Structured listing database with category filtering, search, and escrow workflows",
      "Pi Browser SDK integration with strict PiNet framing and security headers",
    ],
  },
  {
    slug: "bazaarwork",
    name: "BazaarWork",
    track: "flagship",
    shortTag: "Pi Flagship · Freelance",
    category: "Freelance Services Marketplace",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://bazaarwork-app.pages.dev",
    ctaLabel: "Open BazaarWork",
    keyFact: "0% freelancer fee · 5% buyer fee",
    accent: "forest",
    iconKey: "briefcase",
    tagline: "Hire builders & creatives in Pi — 0% freelancer commission.",
    summary:
      "Connect with developers, designers, writers, and specialists worldwide using escrow-protected milestones, transparent 5% buyer fees, and zero commission taken from freelancers.",
    liveNowNote:
      "Live on Cloudflare Pages & Workers with verified D1 schema, gig listings, project briefs, and itemized fee summaries.",
    repoName: "devwrightlabs/BazaarWork",
    highlights: [
      "0% freelancer commission — talent keeps 100% of their listed rate",
      "Transparent 5% buyer fee shown upfront before checkout",
      "Escrow-protected milestones, custom project briefs, and verified reviews",
      "Mobile-first 393px iPhone UX with complete empty, loading, error, and success states",
    ],
    architecture: [
      "Cloudflare Pages frontend backed by Workers API and D1 relational database",
      "End-to-end automated unit and Playwright verification across mobile and desktop",
      "Strict PiNet CSP headers and official Pi Auth sign-in flow",
    ],
  },
  {
    slug: "plu-lumina",
    name: "PLU-Lumina",
    track: "flagship",
    shortTag: "Pi Flagship · Intelligence & Shield",
    category: "On-Chain Intelligence & Security",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://plu-lumina-app.pages.dev",
    ctaLabel: "Open PLU-Lumina",
    keyFact: "Non-custodial · Shield + Contract Studio",
    accent: "ocean",
    iconKey: "shield",
    tagline: "Non-custodial Pi on-chain intelligence, Lumina Shield & AI Contract Studio.",
    summary:
      "Inspect Pi on-chain activity, scan addresses and contracts for risk with Lumina Shield, and draft or audit smart contracts inside the unified AI Contract Studio.",
    liveNowNote:
      "Live on today's unified production build across Cloudflare Pages and Workers with Contract Studio and Lumina Shield.",
    repoName: "devwrightlabs/PLU-Lumina",
    highlights: [
      "Lumina Shield real-time risk scanning for wallets, tokens, and contract interactions",
      "AI Contract Studio for drafting, inspecting, and explaining smart-contract logic",
      "100% non-custodial — never asks for seed phrases, private keys, or wallet custody",
      "Unified mobile-first workspace built for Pi Browser and modern phones",
    ],
    architecture: [
      "Cloudflare Pages & Workers edge runtime with unified SPA routing",
      "Clean adapter architecture for live on-chain data and verifiable sandbox fallbacks",
      "Strict Content-Security-Policy and PiNet framing compliance",
    ],
    positioningNote:
      "PLU-Lumina is a non-custodial analytics, security, and developer studio tool — not a bank, exchange, or custodian.",
  },
  {
    slug: "bahamian-smb",
    name: "Bahamian SMB Web & Payments",
    track: "services",
    shortTag: "Studio Service · Nassau & Bahamas",
    category: "Custom Local Business Software",
    statusLabel: "Accepting Clients",
    statusTone: "open",
    ctaLabel: "Start a Project",
    keyFact: "Websites · Booking · Local Payments",
    accent: "slate",
    iconKey: "globe",
    tagline: "Custom websites, booking & payment integrations for Nassau & Bahamas businesses.",
    summary:
      "Fast, mobile-first websites, online appointment and tour booking, and local payment integrations engineered specifically for Bahamian hospitality, retail, and service businesses.",
    liveNowNote:
      "Currently onboarding Nassau and Family Island businesses directly through DevWright Labs.",
    highlights: [
      "Phone-first websites that load fast on mobile data and turn visitors into calls or bookings",
      "Online appointment scheduling, restaurant menus, tour reservations, and inquiry forms",
      "Clean integration with local and international payment processors (never handling raw card data)",
      "Direct founder-led delivery from Nassau, Bahamas with transparent fixed-scope pricing",
    ],
    architecture: [
      "Cloudflare global edge hosting for instant load times across the Bahamas and worldwide",
      "Custom React / TypeScript frontends with SEO, Google Maps readiness, and analytics",
      "Ongoing maintenance and rapid updates powered by our AI-assisted engineering studio",
    ],
  },
];

export function findProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug || p.legacySlugs?.includes(slug));
}

export const STUDIO_LANES: StudioLane[] = [
  {
    num: "01",
    id: "pi-flagship",
    badge: "Flagship Lineup",
    name: "Pi Network Applications",
    description:
      "Our five flagship products — hosting, dollar-pegged payment rails, P2P commerce, freelance work, and on-chain security — engineered natively for Pi Browser and mobile.",
    deliverables: [
      "Official Pi Auth sign-in only (zero email/password bloat)",
      "Strict PiNet CSP framing and integer-stroop payment math",
      "5 live apps ready to open and test today",
    ],
    ctaText: "Explore all 5 apps",
    ctaHref: "/products",
  },
  {
    num: "02",
    id: "web3-ai",
    badge: "Custom Engineering",
    name: "Crypto, Web3 & AI Software",
    description:
      "Beyond Pi Network, DevWright Labs builds full-stack SaaS platforms, developer APIs, non-custodial Web3 dashboards, and AI-powered workflow tools for founders and teams.",
    deliverables: [
      "End-to-end TypeScript, React, Cloudflare Workers & D1/Postgres stacks",
      "Automated QA, mobile viewport verification, and clean handoff",
      "Rapid AI-accelerated iteration without sacrificing visual craft",
    ],
    ctaText: "Discuss a build",
    ctaHref: "/contact",
  },
  {
    num: "03",
    id: "bahamian-smb",
    badge: "Nassau & Bahamas",
    name: "Bahamian SMB Web & Payments",
    description:
      "Practical digital infrastructure for Bahamian businesses: modern mobile websites, online booking flows, and reliable payment integrations built right here in Nassau.",
    deliverables: [
      "Custom sites for restaurants, tours, clinics, and local retail",
      "Mobile-first booking, WhatsApp/email inquiry routing, and local SEO",
      "Clear upfront pricing with zero bloated agency retainers",
    ],
    ctaText: "Book a consultation",
    ctaHref: "/contact",
  },
];

export const CRAFT_PRINCIPLES: CraftPrinciple[] = [
  {
    num: "01",
    title: "Phone-native before desktop",
    body: "Every screen is engineered first for 375–430px iPhone viewports — centered gutters, zero horizontal overflow, thumb-zone primary actions, and real visual depth.",
  },
  {
    num: "02",
    title: "Non-custodial & honest by design",
    body: "We build software tools, never banks or exchanges. Our apps never ask for wallet passphrases, never hide fees, and never publish invented traction numbers.",
  },
  {
    num: "03",
    title: "Working end-to-end today",
    body: "We do not ship hollow mockups. Every flagship product runs live on Cloudflare edge infrastructure with clean adapters ready for Mainnet scale.",
  },
  {
    num: "04",
    title: "AI-powered studio velocity",
    body: "Founded in Nassau, Bahamas by Brenden Shawn Necy, our AI-assisted engineering workflow turns product specs into verified, tested releases continuously.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does DevWright Labs build?",
    answer:
      "DevWright Labs is an all-inclusive AI-powered software studio based in Nassau, Bahamas. Pi Network is our flagship product lineup — Cherri Hosting, PegPay, BazaarNet, BazaarWork, and PLU-Lumina — and we also build custom Crypto/Web3 software, AI tools, and Bahamian SMB Web & Payments solutions.",
  },
  {
    question: "Is DevWright Labs a bank, exchange, or money transmitter?",
    answer:
      "No. DevWright Labs builds software and SaaS developer tools. Products like PegPay and PLU-Lumina are strictly non-custodial: we never hold user funds, never process raw card data, and never ask for wallet seed phrases or passphrases.",
  },
  {
    question: "How does sign-in work across your Pi Network apps?",
    answer:
      "Every DevWright Labs Pi app uses official Pi Auth only — no Gmail, no Google OAuth, and no email/password sign-in. Open any flagship link inside Pi Browser to sign in seamlessly with your Pi account.",
  },
  {
    question: "What is your refund standard?",
    answer:
      "Our studio standard is a clear 7-day refund window on a customer's first paid plan, alongside transparent upfront fee disclosures on every checkout screen. See our Refunds page for full details.",
  },
  {
    question: "How can I hire DevWright Labs for a website or custom software project?",
    answer:
      "Email devwrightlabs@gmail.com or use the project inquiry builder on our Contact page. Tell us what you are building — whether a Bahamian SMB website, a Pi/Web3 product, or an AI tool — and we will reply directly with scope and next steps.",
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: "2026-12-21-brand-lineup",
    date: "Dec 21, 2026",
    category: "Studio",
    product: "DevWright Labs",
    title: "Unified display names, live production links & studio site redesign",
    summary:
      "Standardized display names across the flagship lineup — PegPay and BazaarNet alongside Cherri Hosting, BazaarWork, and PLU-Lumina — and launched the redesigned warm editorial studio site.",
    details: [
      "Updated all product cards and routes to official Dec 21 display names while preserving legacy URLs",
      "Added Bahamian SMB Web & Payments as a dedicated studio service lane",
      "Replaced legacy purple styling with a warm alabaster, deep reef teal, and brushed gold palette",
    ],
  },
  {
    id: "2026-12-21-pegpay-prod",
    date: "Dec 21, 2026",
    category: "Payments & Commerce",
    product: "PegPay",
    productSlug: "pegpay",
    title: "PegPay live on Cloudflare Pages & Workers with offline-verified POS",
    summary:
      "Deployed PegPay with D1 migrations, live Ed25519 receipt signing, 5-minute webhook cron delivery, and Pi Auth sign-in.",
    details: [
      "Verified /, /pos, /checkout, /refund, /terms, /privacy, and /sdk/v1/pipeg.js live",
      "Enforced integer-stroop math, 2% volatility quote buffer, and strict PiNet CSP headers",
    ],
  },
  {
    id: "2026-12-21-bazaarwork-prod",
    date: "Dec 21, 2026",
    category: "Flagship Apps",
    product: "BazaarWork",
    productSlug: "bazaarwork",
    title: "BazaarWork production deploy with 18 D1 migrations & full E2E pass",
    summary:
      "Shipped updated BazaarWork build with 0% freelancer commission, itemized 5% buyer fee, and 393px mobile polish.",
    details: [
      "Passed 18/18 unit tests and 204/204 Playwright E2E checks before deploy",
      "Verified live /api/health, /api/gigs, /api/briefs, and PiNet CSP headers",
    ],
  },
  {
    id: "2026-12-21-plu-lumina-unified",
    date: "Dec 21, 2026",
    category: "Intelligence & Shield",
    product: "PLU-Lumina",
    productSlug: "plu-lumina",
    title: "PLU-Lumina unified build with Contract Studio & Lumina Shield",
    summary:
      "Consolidated on-chain intelligence, Lumina Shield scanning, and AI Contract Studio into one live production deployment.",
    details: [
      "Live on both Cloudflare Pages and Workers with unified routing",
      "100% non-custodial architecture with zero seed-phrase prompts",
    ],
  },
];
