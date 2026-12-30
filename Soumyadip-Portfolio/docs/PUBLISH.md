# Keep, publish and update the portfolio

## Keep the master copy

Keep the whole extracted folder on your laptop and a separate backup, ideally a private Git repository or a second drive. Save a dated ZIP after meaningful changes. Hosting providers and free plan terms can change. The folder is portable and has no server dependency. A fixed web address depends on your host or domain registration.

## Prepare a release

After saving your profile, run `node tools/package.mjs` in the project folder. This uses Node.js 20+ and the ZIP utility included with Windows 11. It preserves the supplied PDF, refreshes static sharing information, checks for missing or unexpected public files and creates a dated ZIP. Review the phone number and grades in the PDF before sharing. Keep backups and the editor private.

If the Windows ZIP utility is unavailable, use `node tools/refresh.mjs` and then `node tools/check.mjs`. After both commands pass, compress the **contents** of dist. Keep the ZIP outside dist. Check that index.html is at its root. Review the PDF and links before every upload. Use a backup for rollback.

## First deployment

Review the portrait, email, public links and interest in hiring before uploading. A preview marked private is for your own review. The public deployment must be accessible without your login.

### Using Cloudflare Pages with Git

This is convenient if you already use GitHub and expect frequent updates.

1. Create a private repository for the full extracted project. Check that the repository root contains the dist directory directly. Keep private documents, tokens and backups out of Git.
2. Connect that repository to a new Cloudflare Pages project. Choose your production branch, usually main. Choose no framework, leave the build command blank and set the build output directory to **dist**. Use the repository root as the working directory.
3. Check the assigned pages.dev URL after deployment. Open it in a private browser window and on your phone. Try the résumé, a project source link, the day/night switch and your email.
4. For future edits, prepare a release locally and push the updated public files to your connected production branch. Review the resulting deployment.

See [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) and [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/).

### Using Cloudflare Pages with Direct Upload

Choose this route if you want to upload a folder by hand. Cloudflare documents that switching a Direct Upload project to Git integration later requires creating a new project.

1. In Workers & Pages, choose Pages and the direct upload option. Choose a project name.
2. Upload **dist** or a ZIP with **index.html at its root**. The full editable kit contains your owner tools and must stay private.
3. After future edits upload the updated public files to the same project. Keep the original master copy.

Use the latest public ZIP. The [Cloudflare Pages free plan](https://developers.cloudflare.com/pages/platform/limits/) supports a small static portfolio.

See [Cloudflare Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).

### Other hosting

For GitHub Pages on GitHub Free, use a separate public repository with only the extracted contents of the public ZIP at its root. In Settings → Pages, select Deploy from a branch, your branch and the root folder. A user site normally uses a repository named SOUMYA3657.github.io. A project site lives beneath a path. Relative links support both. See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Other static hosts can serve the same folder. If you later register a custom domain, keep it renewed and point it to your host. A custom domain is optional.

## After you publish

Once you know the public address, run `node tools/refresh.mjs https://example.org/portfolio/` with your real HTTPS address including its final slash. This sets the canonical address and social image using the local day landscape. The release helper preserves it on later runs. Run packaging again and upload the new release. Repeat with the new address if you change hosts. Without an address the site uses text sharing metadata.

Verify that /editor.html and the owner tools are absent from the public deployment. Check project links, résumé printing and the displayed email while logged out. Add the verified public link to GitHub, LinkedIn and applications. Retest after a major change. If a release breaks, restore your last good backup and redeploy its public folder.
