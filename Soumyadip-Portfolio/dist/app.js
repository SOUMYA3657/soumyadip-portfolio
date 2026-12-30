'use strict';
(() => {
  const {escape:e,link,tagList,icon,validMail,asset,projectKey,socialLinks,photos} = UI;
  const $ = s => document.querySelector(s);
  const site = $('#site');
  const dialog = $('#project');
  const draft = parent!==window && location.search==='?draft' &&
    (location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname));
  let data, previous, archive=false;
  const art = key => `<img class="pixel ${key}" src="assets/${key}.svg" alt="">`;
  const cover = p => {
    if (['hand','ship','harbor'].includes(p.cover))
      return `<div class="cover ${p.cover}" aria-hidden="true"></div>`;
    if (asset(p.cover)) return `<img loading="lazy" class="cover" src="${e(p.cover)}" alt="">`;
    return `<div class="cover other" aria-hidden="true">${icon('code',60)}</div>`;
  };
  const title = (name,artwork) => `<h2>${art(artwork)}${e(name)}</h2>`;
  const resume = `<a href="${UI.resumePdf?'resume.pdf':'resume.html'}" class="btn resume">${icon('doc',18)}Résumé</a>`;
  function socials(show=false){
    return socialLinks(data).map(({name,url})=>{
      const kind=name.toLowerCase();
      const hasIcon=['github','linkedin'].includes(kind);
      return link(url,(hasIcon?icon(kind,23):'')+(show||!hasIcon?e(name):''),'social',name+' profile');
    }).join('');
  }
  const mail = p => validMail(p.email) ? `<a class="btn primary email" href="mailto:${e(p.email)}">${icon('mail',20)}<span>${e(p.email)}</span></a>` : '';
  function render(d) {
    data=d;
    const p = d.person;
    const images=photos(d).filter(x=>asset(x.path));
    const skills=d.skills.length||d.ideas.length||d.certifications.length;
    const about=p.about||d.education.length||images.length||d.facts?.length;
    const contact=validMail(p.email)||p.looking||socials();
    const sections=['Home',d.projects.length&&'Projects',d.jobs.length&&'Experience',skills&&'Skills',about&&'About',contact&&'Contact'].filter(Boolean);
    const nav=sections.map(n=>`<a href="#${n.toLowerCase()}">${n}</a>`).join('');
    document.title = p.name+' · '+p.headline;
    const brand = `<a class="brand" href="#home"><img src="assets/mark.svg" alt="" width="40" height="40"><b>${e(p.brand)}<span>.</span></b></a>`;
    site.innerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <header><div class="wrap topbar">
        ${brand}<nav id="navigation" aria-label="Main">${nav}</nav>
        <div class="actions"><button class="iconbtn" id="theme"></button>${resume}
        <button class="iconbtn" id="menu" aria-expanded="false" aria-controls="navigation" aria-label="Menu">${icon('menu',24)}</button></div>
      </div></header>
      <main id="main" tabindex="-1">
        <section class="hero${p.name.length>24||p.intro.length>180||socialLinks(d).length>3?' extended':''}" id="home" aria-labelledby="name">
          <div class="scene" aria-hidden="true"></div>
          <div class="wrap hero-inner"><div class="intro">
            <div class="hello">${art('wave')}Hi, I’m</div>
            <h1 id="name">${e(p.name)}<span>.</span></h1>
            <p class="headline">${e(p.headline)}<span aria-hidden="true" class="cursor"></span></p>
            ${p.intro?`<p class="lead">${e(p.intro)}</p>`:''}
            <div class="buttons">${d.projects.length?`<a class="btn primary" href="#projects">${icon('folder',20)}View projects</a>`:resume}
              ${contact?`<a class="btn ghost" href="#contact">${icon('mail',19)}Get in touch</a>`:''}</div>
            <div class="quick">${socials()}${p.location?`<span class="location">${icon('pin',17)}${e(p.location)}</span>`:''}</div>
          </div></div>
        </section>
        ${d.projects.length?`<section class="wrap section projects" id="projects" aria-labelledby="project-heading">
          <div class="section-head"><h2 id="project-heading">${art('folder')}<span>Featured projects</span></h2>
            <button id="archive" class="simple" aria-controls="catalog" aria-expanded="false"></button></div>
          <div id="catalog"></div>
        </section>`:''}
        ${d.jobs.length?`<section class="tint" id="experience"><div class="wrap section split">
          <div>${title('Experience','case')}</div>
          <div class="timeline">${d.jobs.map(j=>`<article>
            <div class="jobhead"><h3>${e(j.title)}</h3><span class="period">${e(j.period)}</span></div>
            <p class="company">${e(j.organization)}</p>
            <p>${e(j.description)}</p><div class="tags">${tagList(j.tools)}</div>
          </article>`).join('')}</div>
        </div></section>`:''}
        ${skills?`<section id="skills" class="wrap section">${title(d.skills.length?'Technical skills':'Learning & activities','star')}
          <div class="skill-grid">${d.skills.map(s=>`<article><h3>${e(s.area)}</h3><p>${e(s.items)}</p></article>`).join('')}</div>
          ${d.certifications.length?`<details><summary>Certifications ${icon('plus')}</summary><ul>${d.certifications.map(c=>{
            const caption=e(c.name)+(c.issuer?' · '+e(c.issuer):'');
            return '<li>'+(link(c.url,caption)||caption)+'</li>';
          }).join('')}</ul></details>`:''}
          ${d.ideas.length?`<details><summary>Hackathon concepts ${icon('plus')}</summary>
            <p>These team proposals describe how we would approach each problem.</p>
            <div class="ideas">${d.ideas.map(i=>`<article><h3>${e(i.name)}</h3><p class="company">${e(i.event)}</p><p>${e(i.summary)}</p></article>`).join('')}</div></details>`:''}
        </section>`:''}
        ${about?`<section id="about" class="tint"><div class="wrap section about ${images.length?'':'no-photo'}">
          ${images.length?`<div class="photos">${images.map(x=>`<img loading="lazy" class="portrait" width="280" height="306" src="${e(x.path)}" alt="${e(x.alt||p.name)}">`).join('')}</div>`:''}
          <div>${title('About me','heart')}${p.about.split('\n').filter(Boolean).map(t=>`<p>${e(t)}</p>`).join('')}
          ${(d.facts||[]).map(f=>`<p><strong>${e(f.name)}</strong> · ${e(f.value)}</p>`).join('')}
          ${d.education.length?'<h3>Education</h3>':''}${d.education.map(s=>`<div class="degree"><div><b>${e(s.degree)}</b><p>${e(s.school)}</p></div><span class="period">${e(s.years)}</span></div>`).join('')}</div>
        </div></section>`:''}
        ${contact?`<section class="wrap section contact" id="contact">
          <h2>Get in touch<span>.</span></h2><p>${e(p.looking)}</p>
          <div class="buttons">${mail(p)}${validMail(p.email)?`<button class="btn copy" id="copy">${icon('copy',18)}Copy email</button>`:socials(true)}</div>
          <small role="status" id="status"></small>
        </section>`:''}
      </main>
      <footer><div class="wrap">${brand}<div class="footlinks">${socials(true)}${resume}</div></div></footer>`;
    refreshTheme();
    if($('#catalog'))showCatalog(false);
    updateNav();
    $('#theme').onclick = () => {
      const mode = document.documentElement.dataset.theme==='night'?'day':'night';
      document.documentElement.dataset.theme=mode;
      try {localStorage.setItem('sp-theme',mode)} catch { /* Private browsing */ }
      refreshTheme();
    };
    $('#menu').onclick = () => toggleMenu(!$('#navigation').classList.contains('open'));
    if($('#archive'))$('#archive').onclick = () => {
      showCatalog(!archive);
      $('#projects').scrollIntoView({block:'start'});
      if (archive) $('#search').focus({preventScroll:true});
    };
    if ($('#copy')) $('#copy').onclick = () => copy(p.email,$('#status'),$('.email span'));
  }
  async function copy(value,status,source){
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=source?'Email copied.':'Project link copied.';
    }catch{
      status.textContent='Selected. Use your device’s Copy command.';
      if(!source){
        source=document.createElement('span');
        source.textContent=value;
        status.append(' ',source);
      }
      const range=document.createRange();
      range.selectNodeContents(source);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }
  function refreshTheme(){
    const night=document.documentElement.dataset.theme==='night';
    $('#theme').innerHTML=icon(night?'sun':'moon',22);
    $('#theme').setAttribute('aria-label',night?'Switch to day mode':'Switch to night mode');
    $('#theme').title=night?'Day mode':'Night mode';
    $('meta[name=theme-color]').content=night?'#091329':'#f8fbff';
  }
  function toggleMenu(open){
    $('#navigation').classList.toggle('open',open);
    $('#menu').setAttribute('aria-expanded',String(open));
    $('#menu').innerHTML=icon(open?'close':'menu',24);
    if(open)$('#navigation a').focus({preventScroll:true});
  }
  function updateNav(){
    const links=[...document.querySelectorAll('nav a')];
    const bottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;
    const active=bottom?links.at(-1):links.filter(a=>$(a.hash)?.getBoundingClientRect().top<=120).at(-1);
    links.forEach(a=>{
      if(a===active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    });
  }
  function showCatalog(all) {
    archive=all;
    $('#archive').innerHTML=icon(all?'folder':'grid',17)+(all?'Show featured':'View all projects');
    $('#archive').setAttribute('aria-expanded',String(all));
    $('#project-heading span').textContent=all?'All projects':'Featured projects';
    if(!all) {
      $('#catalog').innerHTML=`<div class="cards">${data.projects.slice(0,3).map((p,i)=>`
        <article class="card">${cover(p)}
          <div class="card-content"><span class="category">${e(p.category)}</span>
          <h3>${e(p.name)}</h3>
          <p>${e(p.summary)}</p><div class="tags">${tagList(p.tools,3)}</div>
          <div class="card-links"><button data-project="${i}" aria-label="Read case study for ${e(p.name)}">Case study <span aria-hidden="true">→</span></button>
          ${link(p.repo,icon('github',18)+'Code','source','Source code for '+p.name)}</div></div>
        </article>`).join('')}</div>`;
      return;
    }
    const cats=[...new Set(data.projects.map(p=>p.category).filter(Boolean))];
    $('#catalog').innerHTML=`<div class="filters"><label class="search">${icon('search')}<input id="search" aria-label="Search projects and tools" placeholder="Search projects and tools" type="search"></label>
    <div class="categories" role="group" aria-label="Project category"><button aria-pressed="true" data-filter="">All</button>${cats.map(c=>`<button data-filter="${e(c)}" aria-pressed="false">${e(c)}</button>`).join('')}</div></div>
    <div class="result-summary"><p id="count" aria-live="polite"></p><button id="reset" hidden>Clear filters</button></div><div class="results"></div>`;
    const filter = () => {
      const query=$('#search').value.toLowerCase().trim();
      const category=$('.categories [aria-pressed=true]').dataset.filter;
      const matches=data.projects.map((p,i)=>({p,i})).filter(({p})=>{
        const text=[p.name,p.summary,p.category,p.tools].join(' ').toLowerCase();
        return (!category||p.category===category)&&query.split(/\s+/).every(word=>text.includes(word));
      });
      $('#reset').hidden=!(query||category);
      $('#count').textContent=matches.length?matches.length+' project'+(matches.length===1?'':'s'):'No matching projects.';
      $('.results').innerHTML=matches.map(({p,i})=>`<button class="result" data-project="${i}">
        <span><b>${e(p.name)}</b><small>${e(p.category)}</small></span><span>${e(p.summary)}</span>${icon('plus')}</button>`).join('');
    };
    $('#search').oninput=filter;
    $('.categories').onclick=ev=>{
      const button=ev.target.closest('button'); if(!button)return;
      $('.categories [aria-pressed=true]').setAttribute('aria-pressed','false');
      button.setAttribute('aria-pressed','true'); filter();
    };
    $('#reset').onclick=()=>{
      $('#search').value='';
      $('.categories button').click();
      $('#search').focus();
    };
    filter();
  }
  function openProject(i,preview=false){
    const p=data.projects[i]; if(!p)return;
    const part=(name,body)=>body?`<h3>${name}</h3><p>${e(body)}</p>`:'';
    const links=link(p.repo,icon('github')+'Source code','btn primary')+
      link(p.evidence,icon('doc',17)+'Project notes','btn')+link(p.demo,'Live demo','btn');
    dialog.innerHTML=`<div class="detail">
      <div class="detail-head"><span class="category">${e(p.category)}</span><button class="iconbtn" aria-label="Close project" id="close">${icon('close',24)}</button></div>
      <h2 id="project-title">${e(p.name)}</h2><p>${e(p.summary)}</p><div class="tags">${tagList(p.tools)}</div>
      ${part('The problem',p.problem)}${part('What I built',p.approach)}${part('What I checked',p.result)}
      <div class="buttons">${links}${!draft&&location.protocol!=='file:'?`<button class="btn" id="share">${icon('copy',17)}Copy link</button>`:''}</div>
      <small role="status"></small></div>`;
    // A draft must never move keyboard focus away from the owner's active field.
    dialog.classList.toggle('preview-detail',preview);
    if(preview)dialog.open=true;
    else if (!dialog.open) dialog.showModal();
    $('#close').onclick=closeProject;
    if($('#share'))$('#share').onclick=()=>copy(location.href,$('.detail small'));
    dialog.scrollTop=0;
  }
  function closeProject(){
    if(history.state?.fromCatalog){history.back();return;}
    history.replaceState(null,'','#projects');
    syncRoute();
    $('#projects')?.scrollIntoView();
    $('#archive')?.focus({preventScroll:true});
  }
  function syncRoute(){
    const i=data.projects.findIndex(p=>location.hash==='#project/'+projectKey(p.name));
    if(i>=0){openProject(i);return;}
    if(dialog.open){
      dialog.close();
      if(previous?.isConnected) previous.focus({preventScroll:true});
    }
  }
  site.addEventListener('click',ev=>{
    if(draft && ev.target.closest('.resume')){
      ev.preventDefault(); parent.postMessage({type:'sp-resume'},'*');return;
    }
    const target=ev.target.closest('[data-project]');
    if(target){
      previous=target;
      const i=Number(target.dataset.project);
      history.pushState({fromCatalog:true},'','#project/'+projectKey(data.projects[i].name));
      openProject(i);
    }
    // The menu replaces its icon on click. The original SVG may already be detached.
    if(!ev.composedPath().includes($('#menu'))&&$('#navigation.open'))toggleMenu(false);
  });
  dialog.addEventListener('cancel',ev=>{ev.preventDefault();closeProject();});
  dialog.addEventListener('click',ev=>{if(ev.target===dialog)closeProject()});
  document.addEventListener('keydown',ev=>{
    if(ev.key==='Escape' && $('#navigation').classList.contains('open')) {toggleMenu(false);$('#menu').focus();}
  });
  document.addEventListener('focusin',ev=>{
    if(!ev.target.closest('#navigation,#menu')&&$('#navigation.open'))toggleMenu(false);
  });
  matchMedia('(max-width:900px)').addEventListener('change',()=>toggleMenu(false));
  window.addEventListener('hashchange',syncRoute);
  window.addEventListener('scroll',updateNav,{passive:true});
  window.addEventListener('resize',updateNav);
  render(window.PORTFOLIO);
  syncRoute();
  if(location.hash && !dialog.open) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if(draft){
    addEventListener('message',ev=>{
      if(ev.source!==parent || ev.origin!==(location.protocol==='file:'?'null':location.origin) || ev.data?.type!=='sp-preview') return;
      if(dialog.open) dialog.close();
      if(location.hash)history.replaceState(null,'','#');
      const {profile,section,tab,index,field}=ev.data;
      render(profile);
      if(tab==='ideas') $('.ideas')?.closest('details')?.setAttribute('open','');
      if(tab==='certifications') $('details ul')?.closest('details')?.setAttribute('open','');
      const selector={jobs:'.timeline article',skills:'.skill-grid article',education:'.degree',ideas:'.ideas article',certifications:'details li',photos:'.portrait'};
      if(tab==='projects'&&index>=0){
        if(index>=3)showCatalog(true);
        if(['approach','problem','result','repo','evidence','demo'].includes(field))openProject(index,true);
      }
      const row=tab==='projects'&&index>=3?$('.result[data-project="'+index+'"]'):
        selector[tab]?document.querySelectorAll(selector[tab])[index]:null;
      (row||document.getElementById(section))?.scrollIntoView({behavior:'instant',block:row?'center':'start'});
    });
  }
})();
