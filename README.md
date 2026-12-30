# soumyadip-portfolio
# Soumyadip Paria · AI & ML Portfolio

**[Visit my portfolio](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/)** · [Résumé (PDF)](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/soumyadip-paria-331072291/) · [Email](mailto:pariasoumyadip95@gmail.com)

I’m a B.Tech student in AI and Machine Learning at Aditya University. I expect to graduate in 2027 and am looking for internships and entry-level roles in machine learning and software engineering.

I build Python applications for information retrieval and computer vision. During my internships, I evaluated machine learning models at INFOTACT Solutions and built Flask applications at Oasis Infobyte.

<a href="https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./Soumyadip-Portfolio/previews/desktop-night.png">
    <source media="(prefers-color-scheme: light)" srcset="./Soumyadip-Portfolio/previews/desktop-day.png">
    <img src="./Soumyadip-Portfolio/previews/desktop-day.png" alt="Soumyadip’s portfolio homepage with a pixel-art lakeside landscape, a developer and a cat under a tree, and three featured projects.">
  </picture>
</a>

Mobile previews · [Day](./Soumyadip-Portfolio/previews/mobile-day.png) · [Night](./Soumyadip-Portfolio/previews/mobile-night.png)

## Selected projects

### [SteadyHarbor](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/#project/steadyharbor) · When should a search return nothing?

I combined BM25 keyword search with MiniLM embeddings to match journal entries to readings. When the evidence is weak, the app can skip the suggestion. It found the expected reading for all 10 relevant prompts and declined all 3 unrelated prompts in a small development set. I also used those examples for tuning, so the results don’t establish accuracy on new prompts.

[Source code](https://github.com/SOUMYA3657/steadyharbor) · [Retrieval examples](https://github.com/SOUMYA3657/steadyharbor/blob/main/docs/benchmark.json)

### [AirPoint](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/#project/airpoint) · Why does the cursor move when I click?

My webcam mouse tracked my fingertip so closely that pinching to click could move the cursor off a button. I kept the OpenCV and MediaPipe hand tracking, but anchored each click to the cursor position just before the pinch. A practice mode lets users try clicks and drags before controlling the desktop.

[Source code](https://github.com/SOUMYA3657/AirPoint) · [Gesture testing guide](https://github.com/SOUMYA3657/AirPoint/blob/main/TESTING.md)

### [ShipScale](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/#project/shipscale) · What if 100 checkouts compete for 5 items?

I used an atomic PostgreSQL update to reserve inventory. In a local test with 100 concurrent requests for 5 units, 5 checkouts succeeded and 95 returned HTTP 409. No units were oversold.

[Source code](https://github.com/SOUMYA3657/ShipScale) · [Concurrency test report](https://github.com/SOUMYA3657/ShipScale/blob/main/docs/VERIFICATION.md)

## How the portfolio works

I built the site with **HTML, CSS, and vanilla JavaScript**. Cloudflare Workers serves the static files in [`dist/`](./Soumyadip-Portfolio/dist/). The fonts and pixel art are bundled locally, so the site also opens offline.

- **Project archive.** Open [Projects](https://soumyadip-portfolio.pariasoumyadip95-285.workers.dev/#projects), select **View all projects**, and search for a tool like `PyTorch`. Each case study has a shareable URL.
- **Responsive design.** The landscape moves below the introduction on phones. Both themes support keyboard navigation and reduced motion.
- **Content updates.** [`profile.js`](./Soumyadip-Portfolio/dist/profile.js) supplies the portfolio content. The first three projects become the featured cards. The local editor previews changes before saving, and the résumé PDF is maintained separately.

## Run locally

Open `Soumyadip-Portfolio/dist/index.html` directly in a browser, or use Git and Node.js 20+ to run the checks and start a local preview. No package installation is required.

```sh
git clone https://github.com/SOUMYA3657/soumyadip-portfolio.git portfolio
cd portfolio/Soumyadip-Portfolio
node tools/check.mjs
node tools/preview.mjs
```

Open [the local portfolio](http://127.0.0.1:8086/dist/index.html) or [run the browser checks](http://127.0.0.1:8086/tools/layout-check.html). Press `Ctrl+C` to stop the server.
