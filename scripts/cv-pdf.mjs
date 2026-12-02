// Prints the CV page to the downloadable PDF, using the page's own print styles,
// so the PDF always matches what's on allanrey.es.
//
//   hugo server                              # in another terminal (add -D to include drafts)
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/cv-pdf.mjs                  # master CV → static/cv/Allan-Reyes-CV.pdf
//   node scripts/cv-pdf.mjs <slug>           # tailored CV /for/<slug>/ → static/cv/for/<slug>.pdf
//                                            # (<slug> is the random key in the file's `slug:`)
//   node scripts/cv-pdf.mjs [url] [output]   # any page, any file
//
// Set HUGO_URL to use a server other than http://localhost:1313.
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { chromium } from 'playwright'

const base = (process.env.HUGO_URL ?? 'http://localhost:1313').replace(/\/$/, '')
const arg = process.argv[2]
const isSlug = arg && !/^https?:\/\//.test(arg)
if (isSlug && !/^[a-z0-9][a-z0-9-]*$/.test(arg)) {
  console.error(`"${arg}" isn't a URL or a slug (the slug: key of a file in content/for/)`)
  process.exit(1)
}
const url = isSlug ? `${base}/for/${arg}/` : (arg ?? `${base}/`)
const out =
  process.argv[3] ??
  new URL(isSlug ? `../static/cv/for/${arg}.pdf` : '../static/cv/Allan-Reyes-CV.pdf', import.meta.url).pathname
mkdirSync(dirname(out), { recursive: true })

const browser = await chromium.launch()
// Light theme and no motion, so the name isn't caught mid-animation
const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' })
const res = await page.goto(url, { waitUntil: 'networkidle' })
if (!res?.ok()) {
  console.error(`${url} returned ${res?.status()}. Is hugo server running (with -D for drafts)?`)
  await browser.close()
  process.exit(1)
}
await page.emulateMedia({ media: 'print' })
await page.evaluate(() => document.fonts.ready)

await page.pdf({
  path: out,
  preferCSSPageSize: true, // A4 and margins come from @page in cv.css
  printBackground: false, // paper is white; avoids stray tinted boxes
  scale: 0.7, // the print styles size text in rem, so scale down to fit two A4 pages
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate:
    '<div style="width:100%;text-align:right;padding-right:14mm;font:7pt monospace;color:#8a8f99">' +
    '<span class="pageNumber"></span> of <span class="totalPages"></span></div>',
})
await browser.close()
console.log(`Saved ${out}`)
