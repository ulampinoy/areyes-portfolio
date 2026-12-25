/* Generate CV PDFs from the built site with Playwright.
   Usage:
     npm run build
     node scripts/cv-pdf.mjs            -> public/cv/Allan-Reyes-CV.pdf
     node scripts/cv-pdf.mjs <slug>     -> public/cv/for/<slug>.pdf
   Serves dist/ itself on a throwaway port; no dev server needed. */
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";

const slug = process.argv[2];
const route = slug ? `/for/${slug}/` : "/";
const outDir = slug ? "public/cv/for" : "public/cv";
const outFile = slug ? `${slug}.pdf` : "Allan-Reyes-CV.pdf";

const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".txt": "text/plain" };

const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (path.endsWith("/")) path += "index.html";
    const file = join("dist", path);
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${port}${route}`, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });
await mkdir(outDir, { recursive: true });
await page.pdf({ path: join(outDir, outFile), format: "A4", printBackground: true });
await browser.close();
server.close();

console.log(`Wrote ${join(outDir, outFile)} from ${route}`);
