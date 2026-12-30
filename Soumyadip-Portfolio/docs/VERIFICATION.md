# Local release verification · 30 December 2026

The current release is **Portfolio-publish-20261230090904.zip**. All 26 files match the public folder byte for byte. The résumé is the supplied one-page, US Letter PDF with nine links. The file in the ZIP and the browser download both match the approved original exactly. The owner confirmed inclusion of the phone number and grades. Nothing was published.

After replacing the résumé, Chrome passed the direct header and footer PDF links at desktop and mobile widths, offline and on localhost. The résumé page, profile draft, editor and included layout checks passed without console errors. The checks below describe the earlier **Portfolio-publish-20261230042835.zip** release, which used an automatically generated PDF.

## What passed

| Area | Checks performed |
| --- | --- |
| Content | 13 projects, 2 internships, 6 skill groups, 3 education entries, 7 certificates and 4 separately labelled hackathon concepts. No project benchmarks were rerun or changed. |
| Layout | Headless Chrome and Edge on Windows, both themes at 320, 360, 375, 390, 430, 640, 681, 700, 768, 810, 900, 901, 960, 961, 1024, 1151, 1280, 1440, 1600, 1920 and 2560 CSS pixels. Checked overflow, theme persistence, unchanged title position and font loading. |
| Interaction | Mobile menu including the icon itself, section navigation, cards, project links, all 13 dialogs, all categories, multiword search, empty results, reset, deep links, Back, Forward, Escape, backdrop close, email address, copy and selection fallback, certificates, proposals and résumé navigation. |
| Accessibility | Keyboard traversal of 29 stops on the closed homepage, skip link, mobile menu focus, modal focus return, reduced motion, touch emulation and no-script fallback. |
| Editor | Edited a disposable profile, a project and a role. Exercised adding, moving both directions and removing entries in all 10 lists. Checked photo selection, social order, phone preview, live typing, portfolio and résumé views, validation focus, invalid URLs, rejection of code after JSON, restore after reload, download and reimport. The final real data matched the original backup. |
| Saving | Tested a browser-private file handle with a simulated picker, verified the written bytes, tested cancellation and the download fallback. The Windows system file picker and overwriting the real profile were intentionally excluded. |
| Résumé | One A4 page, selectable text, nine verified PDF link destinations, visible section headings, no clipped content. Verified the print control calls print, the hosted download matches the PDF and the local Open PDF action opens the viewer. |
| Hosting | Local file URLs and loopback preview. Opened the extracted ZIP in Edge. Used Chrome to serve the extracted files through intercepted local requests at the root and under a project path. No console errors on the final runs. |

## Checks that need a person or a live deployment

All 20 GitHub destinations returned HTTP 200. LinkedIn returned 999 after redirecting the logged-out automated request. Verify your LinkedIn page manually when signed out. The email link and copy actions were tested without sending email. Clipboard success and denial were simulated to keep the system clipboard untouched.

Testing used Chromium browsers and emulated mobile sizes. Physical devices, Safari, Firefox, a screen reader, a physical printer, operating system dialogs, live hosting and social preview scrapers were outside this local test. Set the actual HTTPS address as described in [PUBLISH.md](PUBLISH.md) to enable an absolute social image and canonical link.

## Repeat on the next release

Run `node tools/package.mjs` on Windows 11 to keep the supplied PDF, refresh metadata, run the static checks and package a new ZIP. The Node command uses the included Windows ZIP utility and requires no execution policy changes.

Run `node tools/preview.mjs` and open [the included browser checks](http://127.0.0.1:8086/tools/layout-check.html) in the foreground. Wait for Done and review each result. For substantial edits, also repeat the relevant manual checks above. Check the complete PDF and review all public assets before uploading.
