// Prints the CV page to the downloadable PDF, using the page's own print styles,
// so the PDF always matches what's on allanrey.es.
//
//   hugo server                              # in another terminal
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/cv-pdf.mjs [url] [output]
//
// Defaults: http://localhost:1313/ → static/cv/Allan-Reyes-CV.pdf
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://localhost:1313/'
const out = process.argv[3] ?? new URL('../static/cv/Allan-Reyes-CV.pdf', import.meta.url).pathname

const browser = await chromium.launch()
// Light theme and no motion, so the name isn't caught mid-animation
const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' })
await page.goto(url, { waitUntil: 'networkidle' })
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
