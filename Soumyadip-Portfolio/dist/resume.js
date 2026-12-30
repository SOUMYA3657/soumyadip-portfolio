'use strict';
(() => {
  const {escape:e,link,validMail,socialLinks}=UI;
  const draft=parent!==window && location.search==='?draft' &&
    (location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname));
  function render(d){
    const p=d.person;
    document.title=p.name.replaceAll(' ','_')+'_Resume';
    const groups=(name,list,render)=>list.length?`<section><h2>${e(name)}</h2>${list.map(render).join('')}</section>`:'';
    document.querySelector('main').innerHTML=`
      <h1>${e(p.name)}</h1>
      <div class="meta">${validMail(p.email)?`<a href="mailto:${e(p.email)}">${e(p.email)}</a>`:''}
        ${socialLinks(d).map(x=>link(x.url,e(x.name))).join('')}${p.location?`<span>${e(p.location)}</span>`:''}</div>
      ${p.resumeSummary?`<p>${e(p.resumeSummary)}</p>`:''}
      ${groups('Education',d.education.slice(0,1),s=>`<article><div><h3>${e(s.degree)}</h3><span>${e(s.years)}</span></div><p>${e(s.school)}</p></article>`)}
      ${groups('Experience',d.jobs,j=>`<article><div><h3>${e(j.title)} · ${e(j.organization)}</h3><span>${e(j.period)}</span></div><p>${e(j.description)}</p></article>`)}
      ${groups('Selected projects',d.projects.slice(0,3),x=>`<article><div><h3>${link(x.repo,e(x.name))||e(x.name)}</h3><span class="tech">${e(x.tools)}</span></div><p>${e(x.summary)} ${e(x.result)} ${link(x.evidence,'Notes','project-notes',x.name+' project notes')}</p></article>`)}
      <div class="skills">${groups('Technical skills',d.skills,x=>`<p><strong>${e(x.area)}</strong> · ${e(x.items)}</p>`)}</div>
      ${(d.resume||[]).map(x=>groups(x.name,[x],entry=>`<p class="custom">${e(entry.body)}</p>`)).join('')}`;
  }
  if(UI.resumePdf&&!draft){
    // Bookmarked résumé pages and direct portfolio links use the same supplied document.
    const pdf=document.querySelector('#pdf');
    pdf.download=UI.resumePdf;
    pdf.hidden=location.protocol==='file:';
    document.querySelector('#open-pdf').hidden=false;
    document.querySelector('#print').hidden=true;
    const main=document.querySelector('main');
    main.className='pdf-view';
    main.innerHTML='<object type="application/pdf" data="resume.pdf" aria-label="Résumé PDF"><p><a href="resume.pdf">Open the résumé in a PDF viewer to print or save it.</a></p></object>';
    return;
  }
  render(window.PORTFOLIO);
  if(draft){
    if(UI.resumePdf){
      const note=document.createElement('p');
      note.className='draft-note';
      note.innerHTML='Profile draft only. The portfolio uses a <a href="resume.pdf" target="_blank" rel="noopener">separate PDF</a>.';
      document.querySelector('main').before(note);
    }
    addEventListener('message',ev=>{
      if(ev.source!==parent || ev.origin!==(location.protocol==='file:'?'null':location.origin) || ev.data?.type!=='sp-preview')return;
      render(ev.data.profile);
      if(ev.data.tab==='resume')document.querySelectorAll('.custom')[ev.data.index]?.scrollIntoView({behavior:'instant'});
    });
    document.querySelector('.toolbar a').onclick=ev=>{ev.preventDefault();parent.postMessage({type:'sp-site'},'*');};
  }else if(crypto.subtle){
    // Only offer the one-click snapshot while it matches the displayed profile.
    const pdf=document.querySelector('#pdf');
    const bytes=new TextEncoder().encode(JSON.stringify(window.PORTFOLIO));
    crypto.subtle.digest('SHA-256',bytes).then(hash=>{
      const revision=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
      if(revision!==pdf.dataset.revision)return;
      if(location.protocol==='file:'){
        // Chromium opens local PDFs in its viewer, which offers Save and Print.
        pdf.removeAttribute('download');
        pdf.textContent='Open PDF';
      }else pdf.download=document.title+'.pdf';
      pdf.hidden=false;
    });
  }
  document.querySelector('#print').onclick=()=>window.print();
})();
