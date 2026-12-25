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

for (const route of routes) {
  const dir = path.join(distDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), indexHtml, "utf8");
}

console.log(`Generated static HTML entrypoints for ${routes.length} routes.`);

// Cloudflare Pages serves dist/404.html (HTTP 404) for unknown URLs.
// Use the SPA shell so the React app renders the full site header, nav,
// main, and footer around the not-found page.
fs.writeFileSync(path.join(distDir, "404.html"), indexHtml, "utf8");
console.log("Generated SPA-shell dist/404.html for unknown routes.");
