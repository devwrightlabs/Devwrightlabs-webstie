import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexHtmlPath = path.join(distDir, "index.html");
const indexHtml = fs.readFileSync(indexHtmlPath, "utf8");

const routes = [
  "products",
  "products/cherri-hosting",
  "products/bazaarwork",
  "products/pi-bazaar",
  "products/pi-gateway",
  "products/plu-lumina",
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
