import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

// A known production URL is optional. Never guess a domain or publish a local file URL.
export function pages(d,index,resume,address){
  const {escape:e,safeWeb,socialLinks,validMail,link}=UI;
  const p=d.person, title=e(p.name+' · '+p.headline);
  const description=e(p.name+' · '+(p.intro||p.headline));
  const url=address??index.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if(url&&(!safeWeb(url)||!url.endsWith('/')||/[?#&"]/.test(url)))throw Error('Use the HTTPS address of the published folder ending in /.');
  const links=socialLinks(d);
  const person={'@context':'https://schema.org','@type':'Person',name:p.name,description:p.headline,
    sameAs:links.map(x=>safeWeb(x.url)).filter(Boolean),url:url||undefined};
  const head=`<!-- profile:head -->
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="author" content="${e(p.name)}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:card" content="${url?'summary_large_image':'summary'}">${url?`
  <link rel="canonical" href="${e(url)}">
  <meta property="og:url" content="${e(url)}">
  <meta property="og:image" content="${e(url)}assets/day.webp">
  <meta property="og:image:alt" content="A pixel artist’s lakeside scene with a laptop and a cat">
  <meta name="twitter:image" content="${e(url)}assets/day.webp">`:''}
  <script type="application/ld+json">${JSON.stringify(person).replaceAll('<','\\u003c')}</script>
  <!-- /profile:head -->`;
  const fallback=`<noscript><main class="wrap section"><h1>${e(p.name)}</h1>
    <p>${e(p.headline)}</p><p>${e(p.intro)}</p>
    <ul>${d.projects.slice(0,3).map(x=>`<li>${link(x.repo,e(x.name))||e(x.name)} · ${e(x.summary)}</li>`).join('')}</ul>
    <p>${[...links.map(x=>link(x.url,e(x.name))),validMail(p.email)?`<a href="mailto:${e(p.email)}">Email</a>`:'','<a href="resume.pdf">Résumé (PDF)</a>'].filter(Boolean).join(' · ')}</p>
    <p>Enable JavaScript for the interactive portfolio.</p></main></noscript>`;
  const source=UI.resumePdf?readFileSync(new URL('../dist/resume.pdf',import.meta.url)):JSON.stringify(d);
  const revision=createHash('sha256').update(source).digest('hex');
  return {
    index:index.replace(/<!-- profile:head -->[\s\S]*?<!-- \/profile:head -->/,()=>head)
      .replace(/<noscript>[\s\S]*?<\/noscript>/,()=>fallback),
    resume:resume.replace(/<title>.*?<\/title>/s,()=>`<title>${e(p.name)} · Résumé</title>`)
      .replace(/data-revision="[^"]*"/,()=>`data-revision="${revision}"`)
  };
}
