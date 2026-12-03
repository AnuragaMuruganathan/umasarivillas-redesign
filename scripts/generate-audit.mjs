import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { chromium } from "playwright";

const data = async (path, mime) => `data:${mime};base64,${(await readFile(path)).toString("base64")}`;
const navigationPath = "qa/shots/nav-home-villas-1280x720.png";
if (!existsSync(navigationPath)) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
  await page.locator('.desktop-nav a[href="#villas"]').click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: navigationPath });
  await browser.close();
}
const logo = await data("public/images/umasari-logo.png", "image/png");
const font = await data("public/fonts/asul-regular.woff2", "font/woff2");
const hero = await data(".taste-skill/inspect/desktop-fold.jpg", "image/jpeg");
const mobile = await data(".taste-skill/inspect/mobile-fold.jpg", "image/jpeg");
const navigation = await data(navigationPath, "image/png");
const bottom = await data("qa/shots/bottom-home-1280x720.png", "image/png");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Umasari Rice Terrace Villa — UI, UX & deployment audit</title>
<style>
@font-face{font-family:Asul;src:url(${font}) format("woff2");font-display:swap}
:root{--ink:#1e1a11;--paper:#f6f5f3;--stone:#e8e6e2;--coral:#ff5b57;--white:#fff;--muted:#625f59}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.55 Asul,Arial,sans-serif}img{display:block;max-width:100%;height:auto}h1,h2,h3,p{margin:0}a{color:inherit;text-underline-offset:4px}header{background:var(--ink);color:var(--white);padding:32px 5vw 40px}.header-inner{max-width:1320px;margin:auto;display:grid;grid-template-columns:180px 1fr;gap:36px;align-items:center}.logo{background:#fff;padding:12px}h1{font-size:clamp(36px,5vw,72px);line-height:1;letter-spacing:-.035em;font-weight:400;max-width:15ch}header p{margin-top:16px;color:#dedbd4;max-width:70ch}.wrap{max-width:1320px;margin:auto;padding:40px 5vw}section{padding:36px 0;border-bottom:8px solid var(--stone)}section:last-child{border:0}h2{font-size:clamp(30px,3vw,46px);line-height:1.05;font-weight:400;margin-bottom:22px}h3{font-size:21px;line-height:1.2;margin-bottom:8px}.summary{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.metric{background:var(--white);padding:22px}.metric strong{display:block;font-size:48px;line-height:1}.metric span{display:block;margin-top:8px}.verdict{margin-top:20px;padding:22px;background:var(--coral);font-size:20px}.notes{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:12px}.note{padding:18px;background:var(--stone)}.issue{display:grid;grid-template-columns:1fr 1.4fr;gap:24px;padding:22px 0;border-top:3px solid var(--stone)}.issue:first-of-type{border-top:0}.issue figure{margin:14px 0 0}.issue figcaption{margin-top:8px;color:var(--muted);font-size:15px}.tag{display:inline-block;padding:4px 9px;background:var(--ink);color:var(--white);font-size:14px;margin-bottom:10px}.tag.resolved{background:var(--coral);color:var(--ink)}ul{margin:10px 0 0;padding-left:22px}li+li{margin-top:6px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;background:var(--white)}th,td{text-align:left;vertical-align:top;padding:15px 18px;border-bottom:3px solid var(--stone)}th{background:var(--ink);color:var(--white);font-weight:400}tr:last-child td{border-bottom:0}.pass{color:#21623a;font-weight:700}.review{color:#85500d;font-weight:700}.two-col{display:grid;grid-template-columns:1fr 1fr;gap:24px}.panel{background:var(--white);padding:22px}.screens{display:grid;grid-template-columns:1fr 1fr;gap:16px}.screens figure{margin:0;background:var(--stone);padding:12px}.screens figcaption{margin-top:8px}.small{font-size:15px;color:var(--muted)}code{font-family:ui-monospace,monospace;font-size:.92em}footer{padding:26px 5vw;background:var(--ink);color:var(--white);text-align:center}@media(max-width:760px){.header-inner{grid-template-columns:110px 1fr;gap:18px}.summary{grid-template-columns:repeat(2,1fr)}.notes,.two-col,.screens,.issue{grid-template-columns:1fr}.wrap{padding-top:20px;padding-bottom:20px}section{padding:26px 0}th,td{padding:12px}header{padding-top:24px;padding-bottom:28px}}
@media print{body{background:#fff}.wrap{max-width:none}section{break-inside:avoid}header{color:#000;background:#fff}.logo{max-width:160px}.issue{break-inside:avoid}}
</style>
</head>
<body>
<header><div class="header-inner"><img class="logo" src="${logo}" alt="Umasari Rice Terrace Villa" width="620" height="287"><div><h1>UI, UX & deployment audit</h1><p>Umasari Rice Terrace Villa · Single-page Next.js redesign · Audited 3 December 2026 against the local production build at http://localhost:4173.</p></div></div></header>
<main class="wrap">
<section aria-labelledby="summary">
<h2 id="summary">Summary</h2>
<div class="summary"><div class="metric"><strong>0</strong><span>Critical open issues</span></div><div class="metric"><strong>0</strong><span>High open issues</span></div><div class="metric"><strong>0</strong><span>Medium open issues</span></div><div class="metric"><strong>0</strong><span>Low open defects</span></div></div>
<p class="verdict">No open UI/UX defect was observed in the final tested build. All 80 automated checks pass across three viewports, with zero REVIEW items. Two asset advisories remain; neither requires a design correction.</p>
<div class="notes"><div class="note"><h3>Scope</h3><p>One page at 1440×900, 1280×720, and 390×844. Desktop and mobile navigation, all five room tabs, keyboard tabs, reverse scrolling, reduced motion, image loading, and console errors were exercised.</p></div><div class="note"><h3>Final QA</h3><p>0 FAIL · 0 REVIEW · 80 PASS. Mobile Villas and Facilities bottom padding was reduced to bring the measured spread within the 48px guideline.</p></div></div>
</section>
<section aria-labelledby="open">
<h2 id="open">Current mistakes</h2>
<p>No Critical, High, Medium, or Low defect was confirmed in the audited categories below. The report does not invent issues to fill this section.</p>
<div class="notes"><div class="note"><h3>Advisory: no source footage</h3><p>The source site provides no suitable original video. The hero uses its real photographs with an automatic, control-free slideshow and a reduced-motion still-image fallback. No stock footage was introduced.</p></div><div class="note"><h3>Advisory: original PNG logo</h3><p>The automated raster-logo review was checked manually. The header uses the original 620×287 client PNG, displayed at 122px on desktop, not a screenshot or recreated mark.</p></div></div>
</section>
<section aria-labelledby="resolved">
<h2 id="resolved">Top issues resolved before the final audit</h2>
<article class="issue"><div><span class="tag resolved">High · fixed</span><h3>Navigation landed 76px too low</h3><p><strong>Page and viewport:</strong> /, 1440×900 and 1280×720.</p><p><strong>Cause and impact:</strong> scroll padding and scroll margin both applied the sticky-header height. Every anchor showed part of the previous section.</p><p><strong>Fix:</strong> removed the duplicate margin and verified all six desktop anchors plus mobile Villas navigation.</p></div><figure><img src="${navigation}" alt="Villas section aligned exactly below the sticky header" loading="lazy"><figcaption>Final evidence: the Villas section fills the viewport below the 76px header.</figcaption></figure></article>
<article class="issue"><div><span class="tag resolved">High · fixed</span><h3>Contact section was cut off at the bottom</h3><p><strong>Page and viewport:</strong> /, 1440×900 and 1280×720.</p><p><strong>Cause and impact:</strong> a full-screen minimum height overrode the shorter last-section height, clipping its top by 220px at the page bottom.</p><p><strong>Fix:</strong> matched the last section’s minimum and preferred heights to viewport minus header and footer.</p></div><figure><img src="${bottom}" alt="Contact section and compact footer fitting one laptop screen" loading="lazy"><figcaption>Final evidence: complete contact section and footer at 1280×720.</figcaption></figure></article>
<article class="issue"><div><span class="tag resolved">High · fixed</span><h3>Responsive sources were too small for tall crops</h3><p><strong>Page and viewport:</strong> /, all three viewports.</p><p><strong>Cause and impact:</strong> width-only source selection could choose a small landscape file for a tall object-fit frame. The first run flagged 10 affected images.</p><p><strong>Fix:</strong> serve large WebP files above 700px and 800px mobile variants below it, with explicit dimensions and lazy loading below the hero. Final blurry-image failures: 0.</p></div><figure><img src="${hero}" alt="Full-size original pool photograph in the desktop hero" loading="lazy"><figcaption>Final evidence: sharp original photography, with text kept outside the image.</figcaption></figure></article>
<article class="issue"><div><span class="tag resolved">Medium · fixed</span><h3>Mobile minimum heights created empty bands</h3><p><strong>Measured:</strong> 186px below Experiences and 125px below Reviews at 390×844.</p><p><strong>Fix:</strong> removed desktop minimum-height behavior from mobile sections. Final inner-padding failures: 0.</p></div><div><span class="tag resolved">Medium · fixed</span><h3>Horizontal content could read as clipped</h3><p><strong>Fix:</strong> replaced the experience rail with a complete six-item grid and wrapped the five mobile room tabs into two columns. Final sideways page overflow: 0.</p></div></article>
<article class="issue"><div><span class="tag resolved">Medium · fixed</span><h3>Tap targets and tab relationships</h3><p><strong>Measured:</strong> footer and contact links were 30px high; inactive tabs referenced panels not present in the DOM.</p><p><strong>Fix:</strong> all mobile footer/contact targets are at least 44px. Every tab now references the existing shared room panel. Browser assertions pass.</p></div><div><span class="tag resolved">Low · fixed</span><h3>Unused and broken source assets</h3><p>Three source-site URLs returned HTML instead of images and were excluded rather than replaced with stock. One unused asset was removed with its two generated variants, saving 297,727 bytes. A real garden-pool image replaced a repeated gallery photo.</p></div></article>
</section>
<section aria-labelledby="category">
<h2 id="category">Complete category review</h2>
<div class="table-wrap"><table><thead><tr><th>Category</th><th>Result</th><th>Evidence and remaining notes</th></tr></thead><tbody>
<tr><td>Alignment</td><td class="pass">Pass</td><td>Consistent gutters and shared content edges; no empty grid cells or unbalanced final rows.</td></tr>
<tr><td>Spacing and gaps</td><td class="pass">Pass</td><td>Zero bare gaps between sections. The final mobile padding spread is within the 48px guideline; uneven-padding is a PASS with no REVIEW item.</td></tr>
<tr><td>Overlap and underlay</td><td class="pass">Pass</td><td>Covered-element, escaped-element, section-overlap, and pinned-section checks pass at every viewport. No pinned or stacked sections.</td></tr>
<tr><td>Footer fit</td><td class="pass">Pass</td><td>Contact plus footer fit together at both desktop sizes; footer remains below its 40% viewport-height limit.</td></tr>
<tr><td>Navigation</td><td class="pass">Pass</td><td>Every internal target exists. Desktop anchors, mobile open/close, Escape, and mobile landing were exercised.</td></tr>
<tr><td>Typography</td><td class="pass">Pass</td><td>Asul is the only rendered family, locally hosted in regular and bold. Site-wide typography was increased: 18px desktop body text, 17px navigation, larger interface text, and responsive display headings. No eyebrow headings, clipping, mixed logo fonts, or oversized paragraphs.</td></tr>
<tr><td>Colour and contrast</td><td class="pass">Pass</td><td>Original coral with dark and neutral surfaces. Automated contrast checks report no failure. Dark text is used on coral actions.</td></tr>
<tr><td>Images and crops</td><td class="pass">Pass</td><td>All 20 displayed photographs and the original logo load. No broken or blurry-image failures; no text is baked into replacement graphics.</td></tr>
<tr><td>AI-generated appearance</td><td class="pass">Pass</td><td>No stock or generated images, generic labels, decorative gradients, glass panels, counters, floating cursor, or poetic filler.</td></tr>
<tr><td>Design repetition</td><td class="pass">Pass</td><td>Registry comparison found no close match. The roofline-led horizontal frames and room explorer distinguish the composition.</td></tr>
<tr><td>Mobile UX</td><td class="pass">Pass</td><td>Purpose-built stacked compositions, wrapped room tabs, six visible experiences, 44px targets, and no page-level horizontal scrolling.</td></tr>
<tr><td>Accessibility</td><td class="pass">Pass with scope note</td><td>Visible focus, semantic tabs, alt text, keyboard arrows, Escape, and reduced-motion behavior verified. A full screen-reader audit was not performed.</td></tr>
<tr><td>Motion</td><td class="pass">Pass</td><td>Hero slideshow, small clipped image scaling, and control feedback. No play/pause button, numbering, custom cursor, or motion across section boundaries.</td></tr>
<tr><td>Broken links and console</td><td class="pass">Pass</td><td>No internal anchor failure, local request error, page error, or console error. External transaction flows are listed as not checked.</td></tr>
</tbody></table></div>
</section>
<section aria-labelledby="screens">
<h2 id="screens">Responsive visual evidence</h2>
<div class="screens"><figure><img src="${hero}" alt="Final desktop hero at 1440 by 900" loading="lazy"><figcaption>Desktop: dominant real photograph, concise identity band, and one primary booking action.</figcaption></figure><figure><img src="${mobile}" alt="Final mobile hero at 390 by 844" loading="lazy"><figcaption>Mobile: enlarged image area, intact wordmark, and accessible booking action.</figcaption></figure></div>
</section>
<section aria-labelledby="performance">
<h2 id="performance">Images, storage and performance</h2>
<div class="two-col"><div class="panel"><h3>Deployment storage</h3><ul><li>Final <code>public/</code>: <strong>4,385,719 bytes (4.39 MB)</strong>, 44 files.</li><li>Image payload: 40 WebP variants of 20 used original photographs.</li><li>Source set: 20 JPEGs totaling 3,301,756 bytes. Responsive variants add 1.08 MB of storage but reduce per-device transfer.</li><li>Largest file: <code>riverside-pool-large.webp</code>, 385,550 bytes.</li><li>No original JPEG duplicates, generated audit screenshots, <code>qa/</code>, <code>.taste-skill/</code>, <code>node_modules/</code>, or <code>.next/</code> belong in deployment source storage.</li></ul></div><div class="panel"><h3>Local production transfer</h3><ul><li>Desktop full-image run: 2,717,926 encoded bytes across 27 resources; images 2,531,312 bytes.</li><li>Mobile full-image run: 1,518,678 encoded bytes across 27 resources; images 1,332,064 bytes.</li><li>Local navigation timing: desktop load 172ms; mobile load 95ms. These are local laboratory values, not field-speed promises.</li><li>Below-fold images lazy-load; the active hero image loads eagerly at high priority.</li><li><code>images.unoptimized: true</code> avoids Vercel Image Optimization quota. Pre-sized local WebP files preserve responsive delivery.</li></ul></div></div>
<p class="small" style="margin-top:14px">Storage before/after compares the remote source JPEG set with the final responsive public folder. It does not claim that two variants occupy less storage than one original; the saving is in bytes delivered to each visitor.</p>
</section>
<section aria-labelledby="critique">
<h2 id="critique">Final visual critique</h2>
<div class="panel"><p><strong>Seen in one second:</strong> Umasari’s pool and monumental name.</p><p><strong>Idea:</strong> the villa’s roofline and rice-terrace views become horizontal frames for each part of the stay.</p><p><strong>Live thing:</strong> guests compare five real room types, sizes, views, and photographs in place.</p><p><strong>Layouts:</strong> hero=full-bleed / welcome=split / villas=interactive split / facilities=mosaic / dining=full-bleed split / experiences=grid / gallery=asymmetric grid / review=split / contact=split.</p><p><strong>Scores:</strong> design 8.3 · usability 9.0 · creativity 7.8 · content 8.5 → <strong>overall 8.4</strong>.</p><p><strong>Caps:</strong> none active. No automated failure, missing primary action, content overlay, placeholder, or multi-line hero headline remains.</p><p><strong>Direction:</strong> “The place carries it,” seed 1170505053. Brand type and palette were retained; section geometry was compacted to satisfy the no-gap and footer-fit brief. No external photographs or clip credits are required.</p></div>
</section>
<section aria-labelledby="unchecked">
<h2 id="unchecked">What wasn’t checked</h2>
<ul><li>No booking purchase or availability transaction was submitted on the external reservation platform.</li><li>WhatsApp message sending, Google Maps destination accuracy, and third-party social/review submissions were not executed.</li><li>No real-device farm, Safari/Firefox/Edge cross-browser matrix, or complete screen-reader pass was available; Chromium was used at three viewport sizes.</li><li>No deployed Vercel project was supplied, so deployed headers, caching, analytics, field Core Web Vitals, and live-domain behavior remain unverified.</li><li>No project configuration was changed during this audit. The report was generated from the frozen production build.</li></ul>
</section>
</main>
<footer>Umasari Rice Terrace Villa · Final audit · 0 open defects in the tested scope</footer>
</body></html>`;

await mkdir("audit", { recursive: true });
await writeFile("audit/umasari-audit.html", html);
console.log(`Wrote audit/umasari-audit.html (${Buffer.byteLength(html).toLocaleString()} bytes, self-contained)`);
