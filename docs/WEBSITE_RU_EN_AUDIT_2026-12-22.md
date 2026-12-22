# Corporate website audit — 2026-12-22
Status: source audit complete for main route families; live/browser audit pending.
Baseline: site_assets/home-review05.html (approved Review 05). Branch viiversion.
Evidence: scripts/build-product-site.py blob f278f07ec7e18cde41bc0aa9b3bed7310e3bd252; scripts/build-proposal-pages.py blob 4342e4c1d489e27235c7a56e9d4afb55fc37210a.
Findings: home uses header/header tools and RU/EN/VI selector; generated pages use site-header and RU/EN links, separate CSS and footer. Shared font/color overrides do not establish visual parity. Home EN uses client translation; verify initial HTML and JS-disabled state. Proposal Studio product has separate RU/EN outputs, but EN missing from sitemap route list, mobile toggle removed, legal/support remain bilingual single pages. English corporate footer links to RU Proposal Studio. AutoWorld Georgia explicitly excluded from EN generation. 129 generated pages includes legacy redirects, not 129 unique content pages.
Queue (sequential; no production changes in this audit):
01 Home: verify language routing, initial language, header and theme; preserve approved design.
02 Proposal Studio: verify production RU/EN, restore responsive navigation, align header/footer, add sitemap entry.
03 Products; 04 Software; 05 Solutions; 06 Industries; 07 Cases; 08 Enterprise; 09 Partners; 10 About; 11 Contact; 12 Privacy: each RU/EN pair, approved header/footer/tokens, responsive navigation, language links and metadata.
13 Proposal Studio Support; 14 Privacy; 15 Terms: separate localized routes with reciprocal links, preserve legal meaning.
16 AutoWorld Georgia: EN case with verified claims.
17 Nested product/solution/industry/case routes: enumerate sitemap, check pairs, links, language, canonical, redirects and layout.
Acceptance per route: HTTP 200, correct language content and html lang, reciprocal same-page switch, canonical/hreflang, shared approved visual shell, mobile/desktop screenshots, no broken links, CI and production evidence. Preserve existing lead API, analytics, client demos, plugin runtime. No bulk redesign without page acceptance.
Root AGENTS.md, QUEUE.json, STATE.md returned 404 on branch; this scoped audit does not replace existing project-specific queues.
