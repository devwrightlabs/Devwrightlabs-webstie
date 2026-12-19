export interface Product {
  slug: string;
  name: string;
  shortTag: string;
  category: string;
  statusLabel: string;
  liveUrl: string;
  ctaLabel: string;
  screenshot: string;
  screenshotAlt: string;
  tagline: string;
  summary: string;
  liveNowNote: string;
  repoName: string;
  theme?: "cherri" | "default";
  highlights: string[];
  architecture: string[];
  positioningNote?: string;
}

export interface StudioLane {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  ctaText: string;
  ctaHref: string;
}

export interface FleetRole {
  num: string;
  name: string;
  shortRole: string;
  description: string;
  outputs: string[];
}

export interface ChangelogEntry {
  id: string;
  date: string;
  category: "Infrastructure" | "Marketplaces" | "Intelligence & Shield" | "Studio";
  product: string;
  productSlug?: string;
  title: string;
  summary: string;
  details: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "cherri-hosting",
    name: "Cherri Hosting",
    shortTag: "Flagship · Hosting",
    category: "Decentralized & Edge Hosting",
    statusLabel: "Preview Demo Live",
    liveUrl: "https://cherri-hosting-app.pages.dev",
    ctaLabel: "Open Cherri Hosting",
    screenshot: "/screenshots/cherri-hosting.png",
    screenshotAlt: "Cherri Hosting mobile app preview showing Deploy to the permanent web in teal on deep slate",
    tagline: "Deploy to the permanent web — built like Vercel, paid in Pi.",
    summary:
      "Flagship Pi-native hosting platform for static sites and Pi Browser apps, combining multi-tenant Cloudflare edge delivery, IPFS content-addressed storage, and .pi domain readiness.",
    liveNowNote:
      "The live URL runs an interactive preview demo (no real Pi charges) showcasing the static site deployment flow, pricing tiers, dashboard shell, and IPFS storage overview.",
    repoName: "devwrightlabs/Cherri-hosting",
    theme: "cherri",
    highlights: [
      "Upload a static site and get a content-addressed IPFS URL with edge routing",
      "Multi-tenant Cloudflare R2 immutable prefixes with isolated per-tenant D1 databases",
      "Encrypted environment variables, deployment logs, build timelines, and one-click rollbacks",
      "One-click template gallery, Pi App Studio export importer, and .pi domain readiness checks",
    ],
    architecture: [
      "Cloudflare Pages, R2 immutable asset prefixes, Edge-Router Worker, and isolated D1 databases",
      "Pinata IPFS pinning fallback with DNSLink support for .pi and custom HTTPS domains",
      "USD-anchored plan pricing with Pi conversion powered by Pi Gateway (PiPeg)",
      "Teal (#0FB5AE) on deep slate (#0F1117) mobile-first interface built for Pi Browser",
    ],
  },
  {
    slug: "bazaarwork",
    name: "BazaarWork",
    shortTag: "Freelance · Pi Network",
    category: "Freelance Marketplace",
    statusLabel: "Live Preview",
    liveUrl: "https://bazaarwork-app.pages.dev",
    ctaLabel: "Open BazaarWork",
    screenshot: "/screenshots/bazaarwork.png",
    screenshotAlt: "BazaarWork mobile preview showing Hire Top Talent, Pay in Pi with Find Talent and Start Selling actions",
    tagline: "Hire top talent and get paid in Pi — with escrow-protected milestones.",
    summary:
      "A Pi-native freelance marketplace connecting Pioneers with developers, designers, writers, and builders worldwide using escrow-protected Pi payments and USD-pegged gig packages.",
    liveNowNote:
      "The live URL loads the BazaarWork marketplace interface with category browsing, talent discovery, seller onboarding, and escrow-protected Pi workflow previews.",
    repoName: "devwrightlabs/bazaarwork",
    theme: "default",
    highlights: [
      "Freelancer profiles, structured gig listings, search/category filters, and reviews",
      "Escrow-protected Pi order workflow with structured dispute resolution and evidence timelines",
      "0% seller commission with a transparent 5% buyer-side service fee and USD-pegged packages",
      "Watermarked file delivery locker, monthly retainer packages, and optional listing boosts",
    ],
    architecture: [
      "React + strict TypeScript frontend deployed to Cloudflare Pages",
      "Pi SDK authentication and PiPeg quote/checkout integration for 15-minute USD-to-Pi locks",
      "Supabase Postgres backend with row-level security and platform fee ledger",
      "Verified across mobile viewports (375px–430px) with phone-native navigation",
    ],
  },
  {
    slug: "pi-bazaar",
    name: "Pi Bazaar",
    shortTag: "Commerce · P2P",
    category: "Peer-to-Peer Marketplace",
    statusLabel: "Live Preview",
    liveUrl: "https://pibazaar-j7v.pages.dev",
    ctaLabel: "Open Pi Bazaar",
    screenshot: "/screenshots/pi-bazaar.png",
    screenshotAlt: "Pi Bazaar mobile preview showing P2P Bazaar Marketplace with Login with Pi and category filters",
    tagline: "Buy and sell locally or globally with Pi — built for Pi Browser.",
    summary:
      "A peer-to-peer marketplace for physical goods, digital assets, and local services priced cleanly in Pi, featuring location-aware search, seller dashboards, and escrow order flows.",
    liveNowNote:
      "The live URL loads the Pi Bazaar mobile-first P2P marketplace with Pi login, global/local category filters (Physical Goods, Digital Assets, Services), search bar, and bottom tab navigation.",
    repoName: "devwrightlabs/Pibazaar",
    theme: "default",
    highlights: [
      "Physical goods, digital assets, and services catalog with category and radius filtering",
      "Pi-native login and escrow-backed peer-to-peer checkout flows",
      "Seller dashboard for creating listings, managing orders, messaging buyers, and tracking saved items",
      "USD-anchored pricing support powered by Pi Gateway quote locks",
    ],
    architecture: [
      "Mobile-first React + TypeScript interface built for Pi Browser viewports",
      "Supabase Postgres with row-level security, Realtime updates, and Zustand state",
      "OpenStreetMap / Leaflet location search for local discovery",
      "Cloudflare Pages deployment with Pi SDK integration",
    ],
  },
  {
    slug: "pi-gateway",
    name: "Pi Gateway (PiPeg)",
    shortTag: "SaaS · Payment Rails",
    category: "Developer Payment Infrastructure",
    statusLabel: "Developer Portal Live",
    liveUrl: "https://pi-gateway-app.pages.dev",
    ctaLabel: "Open Pi Gateway Portal",
    screenshot: "/screenshots/pi-gateway.png",
    screenshotAlt: "Pi Gateway (PiPeg) Self-Serve Merchant Portal showing Create Merchant Account and API key generation",
    tagline: "USD-pegged Pi payment rails and developer APIs for Pi apps and merchants.",
    summary:
      "A SaaS developer tool that gives merchants and Pi apps deterministic USD-to-Pi quotes, single-use quote locks, HMAC-signed webhooks, hosted checkout links, and self-serve API keys.",
    liveNowNote:
      "The live URL hosts the Pi Gateway (PiPeg) Self-Serve Merchant Portal where developers and merchants can create an account, sign in, and generate test/live API keys.",
    repoName: "devwrightlabs/Pi-gatway",
    theme: "default",
    highlights: [
      "Exact integer stroops money math (zero floating-point rounding drift)",
      "Median multi-exchange Pi price feed (Gate.io, OKX, Bitget with CoinGecko fallback) and fail-closed safety",
      "Atomic single-use quote locks, hosted checkout links, SVG QR codes, and public payment receipts",
      "Test/Live API key isolation, copy-once key reveal, HMAC-signed webhooks, and embeddable JS SDK",
    ],
    architecture: [
      "Strict TypeScript quote engine, payment state machine, and signed webhook delivery system",
      "PostgreSQL / Cloudflare D1 conditional atomic quote updates and audit logging",
      "Self-serve merchant portal with separate test and live environments",
      "Zero card data storage — strictly a non-custodial SaaS developer API layer",
    ],
    positioningNote:
      "Pi Gateway (PiPeg) is strictly a non-custodial SaaS developer tool and software API layer. DevWright Labs is not a bank, exchange, custodian, or money transmitter.",
  },
  {
    slug: "plu-lumina",
    name: "PLU-Lumina",
    shortTag: "Intelligence · Shield",
    category: "Non-Custodial On-Chain Intelligence",
    statusLabel: "Early Preview Shell",
    liveUrl: "https://plu-lumina-app.pages.dev",
    ctaLabel: "Open PLU-Lumina Preview",
    screenshot: "/screenshots/plu-lumina.png",
    screenshotAlt: "PLU-Lumina early preview dashboard shell showing Connect Pi Wallet and non-custodial status overview",
    tagline: "Non-custodial Pi On-Chain Intelligence & Shield for Pioneers and builders.",
    summary:
      "Pivoted to a strictly non-custodial Pi On-Chain Intelligence & Shield companion: wallet and scam watchtower alerts, on-chain activity monitoring, and DEX/launchpad risk signals without ever touching user funds.",
    liveNowNote:
      "The live URL currently displays the early non-custodial dashboard preview shell awaiting Pi Wallet connection as the interface transitions to the full Intelligence & Shield suite.",
    repoName: "devwrightlabs/PLU-Lumina",
    theme: "default",
    highlights: [
      "Strictly non-custodial — users keep 100% control of their own wallets and keys at all times",
      "Pi On-Chain Intelligence: real-time wallet activity visibility and transaction context",
      "Scam & Phishing Watchtower: pre-interaction risk signals and suspicious-address screening",
      "DEX & Launchpad Companion: transparent token/pool diagnostics with zero custody or yield promises",
    ],
    architecture: [
      "Client-side read-only telemetry and Pi-only App Studio authentication",
      "Non-custodial architecture with zero deposits, zero pooling, and zero custody of user assets",
      "Mobile-first dark interface optimized for Pi Browser viewports",
      "Deployed on Cloudflare Pages for rapid iteration",
    ],
    positioningNote:
      "PLU-Lumina is strictly a non-custodial on-chain intelligence and security companion. It does not accept deposits, hold funds, offer staking yield, or operate as a bank, exchange, vault, or money transmitter.",
  },
];

export const STUDIO_LANES: StudioLane[] = [
  {
    id: "pi-network",
    badge: "Flagship Lineup",
    name: "Pi Network Products",
    subtitle: "Hosting, marketplaces, developer payment rails & on-chain intelligence",
    description:
      "Pi Network is our flagship ecosystem. We build reusable infrastructure first — Cherri Hosting and Pi Gateway (PiPeg) — and ship focused Pi Browser consumer apps like BazaarWork, Pi Bazaar, and PLU-Lumina on top.",
    deliverables: [
      "Pi SDK authentication, integer-stroops payment flows, and Pi Browser mobile UX",
      "Multi-tenant hosting, .pi domain readiness, and developer-friendly payment APIs",
      "Non-custodial on-chain intelligence and scam-watchtower tooling",
    ],
    ctaText: "Explore all 5 flagship products",
    ctaHref: "/products",
  },
  {
    id: "crypto-web3",
    badge: "Chain-Agnostic",
    name: "Crypto & Web3 Engineering",
    subtitle: "Cross-chain tooling, compliance orchestration & post-hack incident help",
    description:
      "Everything we architect on Pi is designed to stay chain-agnostic. We build Web3 developer tools, compliance and orchestration layers for licensed partners, and practical incident tracing and reporting for people affected by crypto hacks.",
    deliverables: [
      "Non-custodial Web3 dashboards, wallet telemetry, and pre-transaction risk screening",
      "Compliance and webhook orchestration layers built for licensed partner rails",
      "Post-hack blockchain incident tracing and structured evidence reporting",
    ],
    ctaText: "Discuss a Web3 project",
    ctaHref: "/contact",
  },
  {
    id: "software-ai",
    badge: "All-Inclusive Studio",
    name: "General Software & AI",
    subtitle: "Production web apps, AI agent workflows & hosted-checkout business builds",
    description:
      "Beyond Web3, DevWright Labs builds full-stack TypeScript web applications, autonomous AI/MCP workflows, and clean websites with hosted-checkout payments (such as Kanoo and Fygaro) for small businesses.",
    deliverables: [
      "Strict TypeScript, React/Next.js, Node/Express, PostgreSQL, and Cloudflare edge builds",
      "Custom MCP servers and AI agent automation pipelines",
      "Small-business web and hosted-checkout payment builds (never storing card data)",
    ],
    ctaText: "Start a software build",
    ctaHref: "/contact",
  },
];

export const FLEET_ROLES: FleetRole[] = [
  {
    num: "01",
    name: "Idea Scout",
    shortRole: "Find the real bottleneck",
    description:
      "Scans Pi ecosystem gaps, merchant friction, and Web3 user pain points to surface practical tools people actually need.",
    outputs: ["Problem briefs", "Ecosystem gap maps", "User workflow targets"],
  },
  {
    num: "02",
    name: "Idea Vetter",
    shortRole: "Pressure-test scope & compliance",
    description:
      "Checks technical feasibility, non-custodial boundaries, and Pi Network developer rules before a single line of code is written.",
    outputs: ["Scope specs", "Compliance guardrails", "Architecture sign-off"],
  },
  {
    num: "03",
    name: "DevWright Builder",
    shortRole: "Ship strict TypeScript code",
    description:
      "Implements frontend UI, APIs, database schemas, and automated tests in clean, reviewable feature branches.",
    outputs: ["TypeScript/React apps", "SQL migrations", "Unit & integration tests"],
  },
  {
    num: "04",
    name: "QA Tester",
    shortRole: "Verify every viewport & flow",
    description:
      "Runs automated browser checks across 375px–1440px viewports, verifies zero console errors, and catches layout or flow regressions.",
    outputs: ["Viewport audits", "Regression checks", "Release checklists"],
  },
  {
    num: "05",
    name: "Marketing",
    shortRole: "Explain it plainly",
    description:
      "Writes accurate, hype-free product pages, launch kits, and changelogs grounded strictly in what is actually built and live.",
    outputs: ["Product positioning", "Website copy", "Launch documentation"],
  },
  {
    num: "06",
    name: "Legal & Compliance",
    shortRole: "Hold the SaaS boundary",
    description:
      "Keeps terms, privacy, refund policies, and product claims strictly aligned with our non-custodial SaaS software studio positioning.",
    outputs: ["Terms & privacy reviews", "Non-custodial disclosures", "Risk checks"],
  },
  {
    num: "07",
    name: "Video & Demos",
    shortRole: "Show the live workflow",
    description:
      "Produces concise product walkthroughs and mobile demos so Pioneers and founders can see how each app works in seconds.",
    outputs: ["Short-form walkthroughs", "Feature demos", "Visual previews"],
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: "all-five-pages-dev-live",
    date: "December 2026",
    category: "Studio",
    product: "DevWright Labs Suite",
    title: "All five flagship Pi Network apps live on Cloudflare Pages",
    summary:
      "Every flagship product now has a public Cloudflare Pages URL returning HTTP 200, with mobile viewport previews verified across iPhone screen sizes.",
    details: [
      "Cherri Hosting preview demo live at cherri-hosting-app.pages.dev",
      "BazaarWork migrated cleanly to bazaarwork-app.pages.dev",
      "Pi Bazaar live at pibazaar-j7v.pages.dev, Pi Gateway portal at pi-gateway-app.pages.dev, and PLU-Lumina preview shell at plu-lumina-app.pages.dev",
    ],
  },
  {
    id: "plu-lumina-pivot",
    date: "December 2026",
    category: "Intelligence & Shield",
    product: "PLU-Lumina",
    productSlug: "plu-lumina",
    title: "PLU-Lumina pivoted to Non-Custodial Pi On-Chain Intelligence & Shield",
    summary:
      "Refocused PLU-Lumina away from staking/vault language into a strictly non-custodial on-chain intelligence, DEX/launchpad companion, and wallet scam watchtower.",
    details: [
      "Removed custodial, staking, and yield framing across studio documentation and web copy",
      "Scoped four non-custodial Intelligence & Shield capabilities for Pioneers",
      "Preserved read-only Pi Wallet connection flow in the live preview shell",
    ],
  },
  {
    id: "cherri-multi-tenant-edge",
    date: "December 2026",
    category: "Infrastructure",
    product: "Cherri Hosting",
    productSlug: "cherri-hosting",
    title: "Cherri Hosting multi-tenant R2/D1 architecture & teal-on-slate UI",
    summary:
      "Built out the flagship Pi-native hosting architecture with Cloudflare R2 immutable prefixes, isolated per-tenant D1 databases, encrypted secrets, and IPFS fallback.",
    details: [
      "Established Cherri’s signature teal (#0FB5AE) on deep slate (#0F1117) mobile UI",
      "Added deployment logs, build timelines, one-click rollbacks, and template gallery modules",
      "Included Pi App Studio export importer and .pi domain readiness checks",
    ],
  },
  {
    id: "pi-gateway-core-rails",
    date: "December 2026",
    category: "Infrastructure",
    product: "Pi Gateway (PiPeg)",
    productSlug: "pi-gateway",
    title: "Pi Gateway (PiPeg) deterministic quote engine & self-serve merchant portal",
    summary:
      "Shipped the TypeScript integer-stroops quote engine, atomic single-use quote locks, HMAC-signed webhook delivery, and live self-serve developer portal.",
    details: [
      "Median multi-exchange Pi price feed (Gate.io, OKX, Bitget with CoinGecko fallback) and fail-closed safety",
      "Separate test and live API key environments with copy-once secret reveal",
      "Strictly positioned as a non-custodial SaaS developer tool with zero card data storage",
    ],
  },
  {
    id: "bazaarwork-marketplace-suite",
    date: "December 2026",
    category: "Marketplaces",
    product: "BazaarWork",
    productSlug: "bazaarwork",
    title: "BazaarWork freelance marketplace, escrow orders & seller tools",
    summary:
      "Completed core freelance marketplace workflows including gig listings, escrow-protected Pi orders, dispute evidence timelines, and USD-pegged packages.",
    details: [
      "0% seller commission paired with a clear 5% buyer-side service fee structure",
      "Added watermarked delivery locker, recurring retainer packages, and seller ad placements",
      "Verified mobile responsiveness across 375px, 390px, and 430px viewports",
    ],
  },
  {
    id: "pi-bazaar-p2p",
    date: "December 2026",
    category: "Marketplaces",
    product: "Pi Bazaar",
    productSlug: "pi-bazaar",
    title: "Pi Bazaar P2P marketplace with Pi login & location discovery",
    summary:
      "Built the peer-to-peer marketplace for physical goods, digital assets, and local services with Pi SDK sign-in, category filters, and seller dashboard.",
    details: [
      "Added global and radius-based search filters for Pioneer buyers and sellers",
      "Wired Supabase Postgres backend with row-level security and Zustand state management",
      "Integrated PiPeg USD-to-Pi pricing support for listing consistency",
    ],
  },
];
