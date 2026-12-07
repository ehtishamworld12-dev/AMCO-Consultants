import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const outputDirectory = path.join(projectRoot, "dist");
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
const { default: App, pages } = await vite.ssrLoadModule("/src/App.jsx");
const basePath = vite.config.base === "/" ? "" : vite.config.base.replace(/\/$/, "");
await vite.close();
const manifest = JSON.parse(await readFile(path.join(outputDirectory, ".vite", "manifest.json"), "utf8"));
const entry = Object.values(manifest).find((item) => item.isEntry);
if (!entry) throw new Error("Could not find the built React entry in the Vite manifest.");

const scriptUrl = `${basePath}/${entry.file}`;
const styleLinks = (entry.css || []).map((file) => `<link rel="stylesheet" href="${basePath}/${file}">`).join("\n    ");

for (const [pageId, page] of Object.entries(pages)) {
  const markup = renderToString(createElement(App, { pageId }));
  const canonicalPath = page.path;
  const pageTitle = page.title.includes("AMCO Consultants") ? page.title : `${page.title} | AMCO Consultants`;
  const robotsMeta = page.robots ? `<meta name="robots" content="${page.robots}">` : "";
  const html = `<!doctype html>
<html lang="en-US">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#10263e">
    <meta name="application-name" content="AMCO Consultants">
    <meta name="description" content="${page.description}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="AMCO Consultants">
    <meta property="og:title" content="${pageTitle}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:locale" content="en_US">
    <meta name="twitter:card" content="summary">
    <link rel="icon" type="image/png" sizes="96x96" href="${basePath}/amco-consultants-icon.png?v=13">
    <link rel="apple-touch-icon" href="${basePath}/amco-consultants-icon.png?v=13">
    ${robotsMeta}
    <title>${pageTitle}</title>
    <link rel="canonical" href="${basePath}${canonicalPath}">
    ${styleLinks}
  </head>
  <body>
    <div id="root">${markup}</div>
    <script type="module" crossorigin src="${scriptUrl}"></script>
  </body>
</html>
`;
  const relativePath = page.path === "/" ? "index.html" : path.join(page.path.slice(1), "index.html");
  const filePath = path.join(outputDirectory, relativePath);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, html);
  if (pageId === "notFound") {
    await writeFile(path.join(outputDirectory, "404.html"), html);
  }
}

console.log(`Pre-rendered ${Object.keys(pages).length} SEO-ready pages.`);
