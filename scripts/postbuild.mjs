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
  const routeHtml = indexHtml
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
fs.writeFileSync(path.join(distDir, "404.html"), indexHtml, "utf8");
console.log("Generated SPA-shell dist/404.html for unknown routes.");
