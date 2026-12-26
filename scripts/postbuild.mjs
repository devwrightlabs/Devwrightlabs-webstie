import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexHtmlPath = path.join(distDir, "index.html");
const indexHtml = fs.readFileSync(indexHtmlPath, "utf8");

const routes = [
  "products",
  "products/cherri-hosting",
  "products/pegpay",
  "products/bazaarnet",
  "products/bazaarwork",
  "products/plu-lumina",
  "products/gatherroom",
  "products/strikegrid",
  "products/movebox",
  "products/scopelock",
  "products/bahamian-smb",
  "products/pi-gateway",
  "products/pi-bazaar",
  "changelog",
  "about",
  "contact",
  "terms",
  "privacy",
  "refunds",
];

// Route-specific document titles, matching what src/App.tsx sets at runtime.
const BASE = "DevWright Labs";
const ROUTE_TITLES = {
  products: `Products & Services — ${BASE}`,
  "products/cherri-hosting": `Cherri Hosting — ${BASE}`,
  "products/pegpay": `PegPay — ${BASE}`,
  "products/bazaarnet": `BazaarNet — ${BASE}`,
  "products/bazaarwork": `BazaarWork — ${BASE}`,
  "products/plu-lumina": `PLU-Lumina — ${BASE}`,
  "products/gatherroom": `GatherRoom — ${BASE}`,
  "products/strikegrid": `StrikeGrid — ${BASE}`,
  "products/movebox": `MoveBox — ${BASE}`,
  "products/scopelock": `ScopeLock — ${BASE}`,
  "products/bahamian-smb": `Bahamian SMB Web & Payments — ${BASE}`,
  "products/pi-gateway": `PegPay — ${BASE}`,
  "products/pi-bazaar": `BazaarNet — ${BASE}`,
  changelog: `Changelog — ${BASE}`,
  about: `About & Craft — ${BASE}`,
  contact: `Contact — ${BASE}`,
  terms: `Terms of Service — ${BASE}`,
  privacy: `Privacy Policy — ${BASE}`,
  refunds: `Refund Policy — ${BASE}`,
};
const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const ORIGIN = "https://devwright-labs-site.pages.dev";
const homeCanonical = `<link rel="canonical" href="${ORIGIN}/" />`;
if (!indexHtml.includes(homeCanonical)) {
  throw new Error("Expected homepage canonical link in dist/index.html");
}

for (const route of routes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });
  // Give each prerendered route its own canonical URL and og:url in the static HTML.
  const routeUrl = `${ORIGIN}/${route}/`;
  const title = ROUTE_TITLES[route];
  if (!title) throw new Error(`Missing static title for route ${route}`);
  const safeTitle = escapeHtml(title);
  const routeHtml = indexHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      '<meta property="og:title" content="DevWright Labs — AI-Powered Software Studio" />',
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      '<meta name="twitter:title" content="DevWright Labs — AI-Powered Software Studio" />',
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(homeCanonical, `<link rel="canonical" href="${routeUrl}" />`)
    .replace(
      `<meta property="og:url" content="${ORIGIN}/" />`,
      `<meta property="og:url" content="${routeUrl}" />`
    );
  fs.writeFileSync(path.join(dir, "index.html"), routeHtml, "utf8");
}

console.log(`Generated static HTML entrypoints for ${routes.length} routes.`);

// Cloudflare Pages serves dist/404.html (HTTP 404) for unknown URLs.
// Use the SPA shell so the React app renders the full site header, nav,
// main, and footer around the not-found page.
const notFoundTitle = escapeHtml(`Page Not Found — ${BASE}`);
const notFoundHtml = indexHtml
  .replace(/<title>[^<]*<\/title>/, `<title>${notFoundTitle}</title>`)
  .replace(
    '<meta property="og:title" content="DevWright Labs — AI-Powered Software Studio" />',
    `<meta property="og:title" content="${notFoundTitle}" />`
  )
  .replace(
    '<meta name="twitter:title" content="DevWright Labs — AI-Powered Software Studio" />',
    `<meta name="twitter:title" content="${notFoundTitle}" />`
  )
  // 404 responses must not be indexed and must not claim a canonical URL.
  .replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, nofollow" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace(/\s*<meta property="og:url"[^>]*>/, "");
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");
console.log("Generated SPA-shell dist/404.html for unknown routes.");
