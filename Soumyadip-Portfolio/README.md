# Soumyadip Paria · Personal portfolio

This folder is the master copy. You can keep it on your laptop, move it to another host or work with it in Codex. The working site and form editor use ordinary HTML, CSS and JavaScript. They work without a paid domain, API key, database or package installation.

## Open it on Windows

1. Extract the entire ZIP. Keep the directory structure intact.
2. Double-click **dist/index.html** for the site. Use the moon or sun icon to switch themes.
3. Open **editor.html** in Chrome or Edge to edit. You can also use **Start-Editor.cmd**. The editor is outside the public folder.
4. Select **Résumé** on the site to open the supplied CV. Use the PDF viewer to download or print it. **dist/resume.html** also provides an Open PDF link and a download button when hosted.

## Replace the CV

Back up the current PDF. Copy your approved CV to **dist/resume.pdf**, keeping that exact path. Then run `node tools/package.mjs`. The release preserves your file byte for byte. The current PDF includes your phone number and grades. Review the document separately when you change profile or contact information.

The private editor’s **Current PDF** link opens the supplied document. **View résumé draft** previews an independent, editable version based on your profile. To switch back to automatic PDF generation, back up your PDF, set `const resumePdf = '';` in **dist/shared.js** and run the packaging command. Generating a PDF from profile data requires Chrome or Edge.

## Make a permanent edit

1. Back up the complete folder. In the editor, choose a section. **Restore draft** recovers unfinished work from the same browser and file or preview address.
2. Edit a field or choose **Add entry**. Use **Move up**, **Move down** and **Remove** to manage lists. The first three projects appear on the site and in the résumé draft. **Profile** includes the draft summary. **Résumé** adds optional sections after your skills. Use **Phone width** to check the narrow layout.
   For photos or project covers, copy the file into **dist/assets** first. **Choose from dist/assets** only sets the filename. Remove unneeded files from the public folder after replacing them.
3. Select **Save profile** and choose the existing **dist/profile.js** file. Confirm replacement. Browser support for direct saves varies. If the file picker is unavailable, choose **Download copy** and replace the old file in dist with the downloaded one. Make sure the final name is exactly profile.js, without a suffix such as (1) or .txt.
4. Reopen the site and editor. If you still see old data, reload with Ctrl+F5. Review all changes. A browser draft can disappear when storage is cleared. The actual file is the lasting copy.
5. Refresh the release before sharing. The website and editor work offline without Node. The Windows release helper uses Node.js 20+ to update search metadata and the no-script page, check the PDF and package the site. From this folder run

   ```powershell
   node tools/package.mjs
   ```

   Check **dist/resume.pdf** and upload only the new **Portfolio-publish-*.zip** or **dist**. Local edits alone never update a public host.

**Prefer VS Code?** Edit dist/profile.js directly. Use double quotes, retain all keys and avoid trailing commas. The first line must begin with window.PORTFOLIO = and the object ends with a semicolon. Save in UTF-8. For import, use only your own profile files.

## Where to look

| File or folder | Purpose |
| --- | --- |
| dist/ | Public website, printable résumé and downloadable PDF |
| dist/profile.js | Editable personal content |
| dist/assets/ | Original day/night scenes, project illustrations, portrait, icons and local fonts |
| editor.html and owner/ | Local form editor, schema and validation |
| Soumyadip-Codex-Prompt.md | Reusable prompt for Codex |
| docs/CONTENT.md | Source notes, privacy checklist and fields |
| docs/DESIGN.md | Portfolio research and design decisions |
| docs/PUBLISH.md | Hosting, updating, backup and migration |
| tools/ | Local server, checks, metadata and PDF generation, Windows packaging |

## Use Codex

Open this entire extracted folder as the workspace. Paste the prompt in Soumyadip-Codex-Prompt.md. Append the specific change you need. For example, ask Codex to add a newly finished project from its README, include its test evidence, and move it to the second featured position. Keep your earlier version as a backup.

## Optional local checks

With Node.js 20 or newer, run the following from the extracted folder. No npm installation is needed. If checks report a stale snapshot, run `node tools/refresh.mjs` and check again.

```sh
node tools/check.mjs
node tools/preview.mjs
```

Open [the website](http://127.0.0.1:8086/dist/index.html), [the editor](http://127.0.0.1:8086/editor.html) or [the browser checks](http://127.0.0.1:8086/tools/layout-check.html). Run the checks with the tab in the foreground and wait for Done. Press Ctrl+C to stop the local preview. The browser checks exercise temporary edits. Close other editor tabs before testing and save all drafts first. Use the loopback preview if your browser restricts local file previews or clipboard access.

## Before sharing

Read docs/CONTENT.md once. The default site includes a photo, professional email, location and public profile links. Remove any asset you do not wish to share from dist, even if it is no longer linked. Send recruiters the public URL after checking it in a logged-out browser. Keep your master folder and a second backup in separate places.
