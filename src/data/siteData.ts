export type ProductTrack = "flagship" | "services";

export type ProductAccent = "teal" | "purple" | "amber" | "coral" | "forest" | "slate";

export interface Product {
  slug: string;
  legacySlugs?: string[];
  name: string;
  track: ProductTrack;
  shortTag: string;
  category: string;
  statusLabel: string;
  statusTone: "live" | "preview" | "open" | "pending";
  liveUrl?: string;
  supportUrl?: string;
  screenshot?: string;
  isDarkCard?: boolean;
  ctaLabel: string;
  keyFact: string;
  accent: ProductAccent;
  iconKey: "server" | "credit-card" | "shopping-bag" | "briefcase" | "shield" | "globe" | "images" | "crosshair" | "package" | "lock";
  tagline: string;
  summary: string;
  liveNowNote: string;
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

export const PI_NON_AFFILIATION_NOTICE =
  "Independent software built for the Pi ecosystem. Not affiliated with or endorsed by Pi Network.";

export const PRODUCTS: Product[] = [
  {
    slug: "pegpay",
    legacySlugs: ["pi-gateway"],
    name: "PegPay",
    track: "flagship",
    shortTag: "Pi Utility · Developer Checkout",
    category: "Non-Custodial Checkout Software",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://pegpay9898.pinet.com",
    supportUrl: "https://pi-gateway-app.pages.dev/support",
    screenshot: "/screenshots/pegpay.png",
    ctaLabel: "Open PegPay",
    keyFact: "90s checkout quote · BYO Pi App key",
    accent: "amber",
    iconKey: "credit-card",
    tagline: "Non-custodial Pi checkout software with 90-second quotes and verified receipts.",
    summary:
      "Stop hand-wiring Pi payment loops or chasing payment screenshots. Drop in PegPay with your own Pi App key, test end-to-end on sandbox.minepi.com, lock a 90-second checkout quote, and verify payments via webhooks.",
    liveNowNote:
      "Live on Cloudflare Pages & Workers with BYO Pi App key sandbox testing, 90-second checkout quotes, Ed25519 POS receipts, webhook confirmations, and a dedicated /support hub.",
    highlights: [
      "90-second checkout quote locked from live median market feeds (Gate.io, OKX, Bitget)",
      "Bring your own Pi App key and test the full checkout lifecycle on sandbox.minepi.com",
      "Verified Ed25519 POS receipts and HMAC-signed webhook confirmations",
      "100% non-custodial developer software — zero wallet custody or user deposits",
    ],
    architecture: [
      "All payment math computed in integer stroops — zero floating-point rounding drift",
      "Cloudflare Workers & D1 conditional quote locking with replay-safe webhook delivery",
      "Drop-in browser checkout script with strict PiNet CSP headers and official Pi Auth",
    ],
    positioningNote:
      "PegPay is strictly non-custodial developer checkout software (BYO Pi App key / sandbox). DevWright Labs is not a bank, exchange, money transmitter, custodian, or licensed financial institution, does not take custody of user wallets or merchant funds, and does not guarantee USD conversion.",
  },
  {
    slug: "bazaarnet",
    legacySlugs: ["pi-bazaar"],
    name: "BazaarNet",
    track: "flagship",
    shortTag: "Pi Utility · Local Commerce",
    category: "Local & Global P2P Marketplace",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://pibazaar-j7v.pages.dev",
    supportUrl: "https://pibazaar-j7v.pages.dev/support",
    screenshot: "/screenshots/bazaarnet.png",
    ctaLabel: "Open BazaarNet",
    keyFact: "Upfront Pi escrow · Delivery proof",
    accent: "coral",
    iconKey: "shopping-bag",
    tagline: "Buy and sell locally for Pi without guessing who to trust.",
    summary:
      "Everyday peer-to-peer commerce built for real trades: upfront Pi escrow workflows, photo proof of delivery, Verified Pioneer reviews, and fast mobile discovery.",
    liveNowNote:
      "Live on Cloudflare Pages with local & global browsing, photo-first listings, price-drop alerts, official Pi Auth sign-in, and a live /support hub.",
    highlights: [
      "Upfront Pi escrow and photo proof of delivery built for everyday local & global trades",
      "Verified Pioneer reviews, seller storefronts, and price-drop alerts",
      "Photo-first mobile feed tuned for fast browsing inside Pi Browser and phones",
      "Official Pi Auth sign-in — zero email, password, or third-party OAuth bloat",
    ],
    architecture: [
      "React + TypeScript mobile-first PWA deployed on Cloudflare Pages",
      "Structured listing database with category filters, search, and support ticketing",
      "Pi Browser SDK integration with strict PiNet framing and security headers",
    ],
  },
  {
    slug: "bazaarwork",
    name: "BazaarWork",
    track: "flagship",
    shortTag: "Pi Utility · Freelance Work",
    category: "Escrow-Protected Freelance Marketplace",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://bazaarwork-app.pages.dev",
    supportUrl: "https://bazaarwork-app.pages.dev/support",
    screenshot: "/screenshots/bazaarwork.png",
    ctaLabel: "Open BazaarWork",
    keyFact: "0% freelancer fee · Watermarked previews",
    accent: "forest",
    iconKey: "briefcase",
    tagline: "Hiring in Pi shouldn't mean trusting a stranger upfront.",
    summary:
      "Hire builders, designers, and specialists with escrow-protected Pi milestones, watermarked deliverable previews until approval, 0% freelancer commission, and an upfront 5% buyer fee.",
    liveNowNote:
      "Live on Cloudflare Pages & Workers with verified D1 schema, gig listings, custom project briefs, itemized fee summaries, and a live /support hub.",
    highlights: [
      "0% freelancer commission — talent keeps 100% of their listed rate",
      "Watermarked deliverable previews until you review and approve the milestone",
      "Transparent 5% buyer fee shown upfront before any checkout is confirmed",
      "Mobile-first 390px UX with complete loading, empty, error, and support states",
    ],
    architecture: [
      "Cloudflare Pages frontend backed by Workers API and D1 relational database",
      "Automated unit and Playwright E2E verification across mobile and desktop",
      "Strict PiNet CSP headers and official Pi Auth sign-in flow",
    ],
  },
  {
    slug: "plu-lumina",
    name: "PLU-Lumina",
    track: "flagship",
    shortTag: "Pi Utility · Security & Dev Studio",
    category: "On-Chain Intelligence, Shield & Contract Studio",
    statusLabel: "Live",
    statusTone: "live",
    liveUrl: "https://plu-lumina-app.pages.dev",
    supportUrl: "https://plu-lumina-app.pages.dev/support",
    screenshot: "/screenshots/plu-lumina.png",
    ctaLabel: "Open PLU-Lumina",
    keyFact: "Read-only safety · Shield + Testnet Studio",
    accent: "purple",
    iconKey: "shield",
    tagline: "Don't trust a Pi token or contract blind.",
    summary:
      "Non-custodial, read-only Pi safety and developer companion: verify G… wallets, scan suspicious links with Lumina Shield, monitor activity in Watchtower, and draft clean Testnet contracts in AI Contract Studio.",
    liveNowNote:
      "Live on Cloudflare Pages & Workers with Lumina Shield, AI Testnet Contract Studio, Watchtower, Receipts, Portfolio inspection, and a live /support hub.",
    highlights: [
      "Lumina Shield instant risk checks for suspicious links, messages, and G… wallets",
      "AI Smart Contract Studio for drafting and inspecting clean Testnet contracts",
      "Watchtower, Receipts, and Portfolio read-only on-chain inspection tools",
      "100% non-custodial read-only safety — never asks for passphrases or private keys",
    ],
    architecture: [
      "Cloudflare Pages & Workers edge runtime with unified SPA routing",
      "Clean read-only adapter architecture for on-chain intelligence and Testnet drafting",
      "Strict Content-Security-Policy and PiNet framing compliance",
    ],
    positioningNote:
      "PLU-Lumina is strictly a non-custodial, read-only security, analytics, and Testnet developer tool — never a bank, exchange, vault, staking service, custodian, or money transmitter.",
  },
  {
    slug: "cherri-hosting",
    name: "Cherri Hosting",
    track: "flagship",
    shortTag: "Pi Utility · Permanent Hosting",
    category: "Decentralized IPFS Static Hosting",
    statusLabel: "Live Preview",
    statusTone: "preview",
    liveUrl: "https://cherri-hosting-app.pages.dev",
    supportUrl: "https://cherri-hosting-app.pages.dev/support",
    screenshot: "/screenshots/cherri-hosting.png",
    isDarkCard: true,
    ctaLabel: "Open Cherri Hosting",
    keyFact: "IPFS permanent storage · Pay with Pi",
    accent: "teal",
    iconKey: "server",
    tagline: "Deploy to the permanent web. Pay with Pi — no servers, no lock-in.",
    summary:
      "Upload your static site or Pi Browser app and get a content-addressed IPFS URL in seconds. Built for permanent decentralized hosting with transparent Pi pricing and one-click rollbacks.",
    liveNowNote:
      "Interactive preview is live on Cloudflare Pages with deployment flow, pricing tiers, developer dashboard, and an in-app /support desk.",
    highlights: [
      "Content-addressed IPFS permanent storage with edge delivery in seconds",
      "Built natively for Pi Browser with transparent Pi pricing and zero server lock-in",
      "Isolated per-tenant deployments, environment variables, and instant rollbacks",
      "Official Pi Auth sign-in only — zero passwords or third-party OAuth required",
    ],
    architecture: [
      "Cloudflare Pages + R2 immutable asset prefixes with isolated D1 databases",
      "IPFS content-addressed storage readiness and .pi domain routing checks",
      "Phone-native mobile interface crafted for 375–430px Pi Browser screens",
    ],
  },
  {
    slug: "gatherroom",
    name: "GatherRoom",
    track: "flagship",
    shortTag: "Pi Community · Live Events",
    category: "Live Event Photo Wall & Crowd Trivia",
    statusLabel: "Pending · Under Development",
    statusTone: "pending",
    ctaLabel: "Pending · Under Development",
    keyFact: "Live photo wall · Crowd trivia rooms",
    accent: "coral",
    iconKey: "images",
    tagline: "Turn a Pi community meetup into a shared live photo wall and trivia room.",
    summary: "Live event photo wall & interactive crowd trivia rooms for Pi communities.",
    liveNowNote:
      "Pending / Under Development. GatherRoom is still being built and is not open to the public yet.",
    highlights: [
      "Live event photo wall for Pi community gatherings",
      "Interactive crowd trivia rooms for Pioneers at the same event",
    ],
    architecture: [
      "In active development for Pi Browser",
      "Public launch link will be added here once GatherRoom is ready",
    ],
  },
  {
    slug: "strikegrid",
    name: "StrikeGrid",
    track: "flagship",
    shortTag: "Pi Game · 3D Arena Shooter",
    category: "3D 4v4 Multiplayer Arena Shooter",
    statusLabel: "Pending · Under Development",
    statusTone: "pending",
    ctaLabel: "Pending · Under Development",
    keyFact: "Stylized 3D · 4v4 arena matches",
    accent: "amber",
    iconKey: "crosshair",
    tagline: "A stylized 3D 4v4 arena shooter built to play inside Pi Browser.",
    summary: "Stylized 3D 4v4 multiplayer arena shooter built for Pi Browser.",
    liveNowNote:
      "Pending / Under Development. StrikeGrid is still being built and is not open to the public yet.",
    highlights: [
      "Stylized 3D arena built for Pi Browser",
      "4v4 multiplayer matches",
    ],
    architecture: [
      "In active development for Pi Browser",
      "Public launch link will be added here once StrikeGrid is ready",
    ],
  },
  {
    slug: "movebox",
    name: "MoveBox",
    track: "flagship",
    shortTag: "Pi Utility · Moving Organizer",
    category: "Moving Inventory & Packing Organizer",
    statusLabel: "Pending · Under Development",
    statusTone: "pending",
    ctaLabel: "Pending · Under Development",
    keyFact: "QR-labeled boxes · Damage proof",
    accent: "teal",
    iconKey: "package",
    tagline: "Keep every moving box labeled, packed, and documented.",
    summary: "QR-labeled moving inventory, damage proof & packing organizer for Pi Pioneers.",
    liveNowNote:
      "Pending / Under Development. MoveBox is still being built and is not open to the public yet.",
    highlights: [
      "QR-labeled moving inventory for every box",
      "Damage proof records for the move",
      "Packing organizer built for Pi Pioneers",
    ],
    architecture: [
      "In active development for Pi Browser",
      "Public launch link will be added here once MoveBox is ready",
    ],
  },
  {
    slug: "scopelock",
    name: "ScopeLock",
    track: "flagship",
    shortTag: "Pi Utility · Freelance Scope",
    category: "Project Scope & Milestone Tracker",
    statusLabel: "Pending · Under Development",
    statusTone: "pending",
    ctaLabel: "Pending · Under Development",
    keyFact: "Scope sign-off · Change orders · Milestones",
    accent: "purple",
    iconKey: "lock",
    tagline: "Keep freelance scope, change orders, and milestones clear for both sides.",
    summary: "Plain-English project scope, change-order sign-off & milestone tracker for Pi freelancers and clients.",
    liveNowNote:
      "Pending / Under Development. ScopeLock is still being built and is not open to the public yet.",
    highlights: [
      "Plain-English project scope for Pi freelancers and clients",
      "Change-order sign-off before extra work starts",
      "Milestone tracker both sides can follow",
    ],
    architecture: [
      "In active development for Pi Browser",
      "Public launch link will be added here once ScopeLock is ready",
    ],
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
    badge: "Flagship Utility Lineup",
    name: "Real-World Pi Ecosystem Apps",
    description:
      "Utility beyond speculation: five live products covering non-custodial checkout software, local P2P commerce, escrow-protected freelance work, on-chain safety & developer tools, and permanent IPFS hosting.",
    deliverables: [
      "Official Pi Auth sign-in only (zero email/password bloat)",
      "Dedicated /support hubs and strict PiNet CSP compliance",
      "5 live apps you can open and inspect right now",
    ],
    ctaText: "Explore all 5 apps",
    ctaHref: "/products",
  },
  {
    num: "02",
    id: "web3-ai",
    badge: "All-Inclusive Studio",
    name: "Crypto, Web3 & AI Software",
    description:
      "Beyond Pi Network, DevWright Labs is an all-inclusive AI-powered software studio building full-stack SaaS apps, developer tools, non-custodial Web3 utilities, and custom AI workflows.",
    deliverables: [
      "End-to-end TypeScript, React, Cloudflare Workers & D1/Postgres stacks",
      "Automated QA, mobile viewport verification, and clean handoff",
      "AI-accelerated engineering velocity without sacrificing editorial craft",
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
    title: "Problem-first everyday utility",
    body: "We build tools that solve concrete daily friction — locking a checkout quote, trading locally without guessing trust, hiring safely, scanning links, and deploying static sites to IPFS.",
  },
  {
    num: "02",
    title: "Non-custodial & honest by design",
    body: "We build software tools, never banks, exchanges, or custodians. Our apps never ask for wallet passphrases, never hide fees, and never publish invented traction numbers.",
  },
  {
    num: "03",
    title: "Phone-native before desktop",
    body: "Every screen is engineered first for 375–430px mobile viewports — balanced gutters, zero horizontal overflow, readable >= 12px typography, and clear primary actions.",
  },
  {
    num: "04",
    title: "AI-powered studio velocity",
    body: "Founded in Nassau, Bahamas by Brenden Shawn Necy, our AI-assisted software studio turns real product specs into verified, live Cloudflare deployments continuously.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does DevWright Labs build?",
    answer:
      "DevWright Labs is an all-inclusive AI-powered software studio based in Nassau, Bahamas. Our flagship lineup brings real-world utility to the Pi ecosystem — PegPay, BazaarNet, BazaarWork, PLU-Lumina, and Cherri Hosting — alongside custom Crypto/Web3 software, AI tools, and Bahamian SMB Web & Payments.",
  },
  {
    question: "Is DevWright Labs a bank, exchange, or money transmitter?",
    answer:
      "No. DevWright Labs builds independent software and SaaS developer tools. Products like PegPay and PLU-Lumina are strictly non-custodial: we never take custody of user wallets or deposits, never guarantee USD conversion, never process raw card data, and never ask for wallet passphrases.",
  },
  {
    question: "How do I get support or report a bug for any of your apps?",
    answer:
      "Every flagship app now has its own live /support hub where you can submit private tickets, report bugs, or upvote feature requests. You can also reach our studio directly at devwrightlabs@gmail.com.",
  },
  {
    question: "How does sign-in work across your Pi ecosystem apps?",
    answer:
      "Every DevWright Labs Pi app uses official Pi Auth only — no Gmail, no Google OAuth, and no email/password sign-in. Open any flagship link inside Pi Browser to sign in seamlessly with your Pi account.",
  },
  {
    question: "How can I hire DevWright Labs for a website or custom software project?",
    answer:
      "Email devwrightlabs@gmail.com or use the inquiry builder on our Contact page. Tell us what you are building — whether a Pi/Web3 tool, a custom AI app, or a Bahamian SMB website — and we will reply directly with scope and next steps.",
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: "2026-12-24-ecosystem-upgrade",
    date: "Dec 24, 2026",
    category: "Studio",
    product: "DevWright Labs",
    title: "Upgraded all flagship apps with live /support hubs & refreshed company site",
    summary:
      "Shipped problem-first UX upgrades and dedicated /support hubs across PegPay, BazaarNet, BazaarWork, PLU-Lumina, and Cherri Hosting, and elevated the DevWright Labs studio site.",
    details: [
      "Verified live /support hubs across all five flagship apps with direct ticketing and feedback boards",
      "Refreshed company site with warm alabaster, royal purple, amber-gold, and Cherri Hosting dark-teal styling",
      "Aligned PegPay and PLU-Lumina positioning strictly around non-custodial developer & safety software",
    ],
  },
  {
    id: "2026-12-21-pegpay-prod",
    date: "Dec 21, 2026",
    category: "Payments & Commerce",
    product: "PegPay",
    productSlug: "pegpay",
    title: "PegPay live on Cloudflare Pages & Workers with 90s checkout quotes",
    summary:
      "Deployed PegPay non-custodial developer checkout software with D1 migrations, live Ed25519 receipt signing, sandbox.minepi.com testing, and Pi Auth sign-in.",
    details: [
      "Verified live /, /pos, /checkout, /refund, /support, /terms, and /privacy routes",
      "Enforced integer-stroop math, 90-second checkout quotes, and strict PiNet CSP headers",
    ],
  },
  {
    id: "2026-12-21-bazaarwork-prod",
    date: "Dec 21, 2026",
    category: "Flagship Apps",
    product: "BazaarWork",
    productSlug: "bazaarwork",
    title: "BazaarWork production deploy with watermarked previews & 0% freelancer fee",
    summary:
      "Shipped BazaarWork with 0% freelancer commission, upfront 5% buyer fee, watermarked deliverable previews, and mobile-first polish.",
    details: [
      "Verified live /api/health, /api/gigs, /api/briefs, /support, and PiNet CSP headers",
      "Completed mobile viewport verification across 375–430px screens",
    ],
  },
  {
    id: "2026-12-21-plu-lumina-unified",
    date: "Dec 21, 2026",
    category: "Intelligence & Shield",
    product: "PLU-Lumina",
    productSlug: "plu-lumina",
    title: "PLU-Lumina unified build with Lumina Shield & AI Testnet Contract Studio",
    summary:
      "Consolidated read-only wallet & link safety (Lumina Shield), Watchtower, Receipts, Portfolio, and AI Testnet Contract Studio into one live deployment.",
    details: [
      "Live on Cloudflare Pages and Workers with unified routing and /support hub",
      "100% non-custodial read-only architecture with zero passphrase prompts",
    ],
  },
];
