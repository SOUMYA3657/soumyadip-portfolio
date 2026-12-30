# Working in this portfolio

- Read README.md, docs/CONTENT.md and docs/DESIGN.md. Check existing changes and keep the owner's content intact.
- dist is the public site. The root editor.html and owner files are private local tools. Keep the deployable output free of owner tools, test fixtures, archives, credentials, source documents and administrative access.
- Keep the site functional from file URLs, standard static hosting and subpaths. Use assets relative to dist. Preserve both themes, semantic controls, navigation, accessible focus and reduced motion.
- Content lives in dist/profile.js. Maintain the JSON-compatible assignment and fields defined in owner/schema.js. Never execute a file selected by the editor. Avoid untrusted HTML and unsafe URLs.
- Prefer changes that need no build step. Run node tools/check.mjs. Review the editor, the résumé and the changed pages. Run the included browser checks as described in README.md if available.
- Use verified facts only. Confirm evidence before changing metrics. Keep hackathon concepts distinct from completed software.
- Do not publish or push externally unless asked. Keep an editable backup before replacing a release.
