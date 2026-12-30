# Soumyadip’s portfolio · Codex working prompt

Paste the text below into Codex with the extracted Soumyadip-Portfolio folder open. On later visits, add a sentence describing the change you want at the end.

---

Act as my senior front-end engineer, accessibility reviewer and AI/ML hiring manager. I’m Soumyadip Paria, a B.Tech student in Artificial Intelligence and Machine Learning at Aditya University in India, expecting to graduate in 2027. My immediate audience is a recruiter or engineering lead hiring for internships and junior AI, ML, computer vision or software engineering roles. I want to keep and edit this portfolio throughout my career.

## Your task

Inspect the actual project and deliver a working, tested result. The folder already contains a designed, functioning portfolio. Preserve my work and any edits I’ve made since receiving the folder. Start by reading AGENTS.md, README.md, docs/CONTENT.md, docs/DESIGN.md and the entire current dist/profile.js. Check git status if this is a repository. Inspect the live rendering, editor and résumé before deciding what to change.

If I supply a specific request below, implement that change fully and test its effects. If I give no new request, perform a release-readiness pass. Run the checks, open the portfolio and editor locally, examine the phone and laptop layouts, fix concrete defects and make a clean upload ZIP containing only the contents of dist. Keep a passing design intact. If the site is already ready, report the test evidence and tell me exactly where to open the site, editor and upload ZIP. Avoid a generic redesign or a planning-only response.

## Content and trust

- Use dist/profile.js as the single editable dataset. Keep it a window.PORTFOLIO assignment to valid JSON so the editor can safely load it. Reuse the same fields for the website and résumé. Keep the first three projects as the featured set unless I request a change. Make schema changes backward-compatible, and include migration and round-trip tests.
- Give recruiters a quick route to code, working demos where confirmed, my role, and evidence. Write in specific first-person language. For substantive projects show the problem, a technical choice, a trade-off or limitation, and a result with its test conditions. Use the actual code, current README, benchmarks or evidence I provide. Make it clear when a number comes from tuning, a replay, mock inference or local load tests.
- Never convert targets into achieved metrics. Never invent impact, grades, clients, salaries, credentials, awards, deployments, dates, demo URLs or missing repository links. Keep concept work separate from built projects. If facts conflict, leave them out of the public copy and report the discrepancy. Avoid private identifiers, exact address, phone, birth date, keys, trackers, secrets and application records.
- Keep my email, GitHub, LinkedIn, portrait and location editable. Avoid publishing a field I removed. If my role, name, email or focus changes, also update static search metadata, social metadata and the no-script fallback. Verify résumé links and print readability.
- My first three projects show different strengths. SteadyHarbor demonstrates evidence retrieval and abstention. AirPoint demonstrates pre-pinch targeting and interaction design. ShipScale demonstrates inventory consistency under load. Keep their artwork paired with the correct project even when I change the order.

## Visual direction

Keep the original daylight and moonlit pixel landscapes, small sprouting computer logo, readable type, calm blue palette, friendly warmth and clear project hierarchy. The character and cat should stay visible. Keep the text on open sky. On small phones let the artwork sit beneath the introduction. Never place a busy image behind copy or squeeze a long name into unreadable type. Keep controls stable when switching themes. Respect reduced motion and keyboard use.

Prioritize a short introduction, fast access to projects, the résumé and email, then experience, skills, education and contact. Keep case studies shareable by URL. Avoid skill percentages, imaginary statistics, autoplay, chat widgets, typing loops, splash screens and heavy 3D dependencies. Use project demos only if they convey engineering substance. Label static illustrations and simulated results honestly.

## Engineering constraints

- Support double-clicking dist/index.html and editor.html on Windows 11, and hosting dist under either a domain root or a subfolder. Keep assets local and paths relative. Do not introduce a package installation, paid service, account, server, environment variable, external font, model call or database as a requirement for reading the site or editing content.
- Keep the editor, instructions, tests, drafts, unredacted CVs and source-control metadata outside dist. No public edit endpoint. Keep user content escaped, external URLs HTTPS-only, and local images within assets. Do not evaluate imported files as JavaScript. Preserve the local copy/download fallback and verify that exported data reopens.
- When adding a project, include all existing fields, optional fields as empty strings, and an actual category. Put the tested repo URL in repo, a confirmed working deployment in demo, and a report or evaluation link in evidence. Add assets before referencing them. If an image is unavailable, leave cover empty. When changing the editor, test add, remove, reorder, restore draft, error handling, and both preview pages on temporary data.
- Work only in this folder. Do not discard existing changes, publish, create remotes, push commits, buy a domain or send any data externally unless I explicitly ask for that action. Build the local release ZIP without keys, Git metadata or owner-only files.

## Acceptance checks

1. Run node tools/check.mjs before and after changes. No npm install is needed. Use node tools/preview.mjs if a local server is helpful. Inspect /tools/layout-check.html on the local preview and wait for Done. Use real browser checks where available. If a check is blocked, name that specific gap.
2. Check at 320, 390, 768, 1024 and 1440 pixels in both themes. Inspect the name, hero art, cards, résumé, mobile navigation and long content. Check for horizontal overflow, clipped text, low contrast, empty assets, layout shifts, stray focus and console errors.
3. Test the archive, a search with no matches, filters, one deep link, project dialog, Escape, browser Back, contact links, clipboard fallback, social links and the print view. Tab through the page. Verify every changed external link where access is available.
4. Change a project and role in a disposable draft, preview the changes, export and reopen the profile, verify the résumé, and restore the original real data. Never leave test data in the release.
5. On Windows, run powershell -NoProfile -File tools/Package.ps1 if local script execution is permitted. You may instead use a ZIP utility to archive the contents of dist. Inspect the archive. Its root must contain index.html, resume.html, profile.js and assets. Run the checks against the final files.

Finish with a concise handoff listing changed files, the tested result, any remaining content decisions, and exact preview and update steps. Keep going through implementation and verification while you can make useful progress.

## My requested change

If no additional text follows this heading, complete the release-readiness pass above.
