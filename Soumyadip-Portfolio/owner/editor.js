'use strict';
(() => {
  const {fields,labels,required,serialize,parse,editable,compact}=Schema;
  const $=s=>document.querySelector(s), e=UI.escape;
  const frame=$('iframe'), siteSrc=frame.getAttribute('src');
  const resumeLabel=UI.resumePdf?'View résumé draft':'View résumé';
  $('#view').textContent=resumeLabel;
  if(UI.resumePdf){
    const current=document.createElement('a');
    current.href='dist/resume.pdf';
    current.textContent='Current PDF ↗';
    current.target='_blank';
    current.rel='noopener';
    $('#view').before(current);
  }
  const storage='sp-portfolio-v1:'+location.pathname;
  const anchors={person:'home',jobs:'experience',projects:'projects',skills:'skills',education:'about',certifications:'skills',ideas:'skills',facts:'about',photos:'about',socials:'home',resume:'home'};
  const hints={
    projects:'The first three projects appear on the homepage and résumé draft. Open a project to preview its details.',
    education:'List your latest degree first. Only the first entry appears on the résumé draft.',
    ideas:'These appear under Hackathon concepts as proposals.',
    photos:'Put images in dist/assets first. The first photo is your portrait. Remove unused files before uploading.',
    socials:'Use GitHub and LinkedIn as link names for their icons. These links also appear on the résumé draft.',
    facts:'These details appear after your About paragraphs.',
    resume:UI.resumePdf?'These edits affect only the draft. To replace the public CV, copy your new PDF to dist/resume.pdf and package again.':'Edit the summary in Profile. Add other sections here, after your skills. Review the print length.'
  };
  const help={tools:'Separate tools with commas.',items:'Separate skills with commas.',path:'Use a local path such as assets/photo.webp.',alt:'Describe the photo. The first photo defaults to your name.',cover:'Use harbor, hand, ship, an image in assets or leave blank for a code icon.',about:'A new line starts a paragraph.',url:'Use a full https:// URL.',email:'Leave blank to hide email.',resumeSummary:'This appears at the top of your résumé.'};
  const long=['intro','about','looking','resumeSummary','summary','problem','approach','result','description','items','body'];
  let data=editable(window.PORTFOLIO),tab='person',dirty=false,timer,index=-1,field='',version=0;
  let recovered;
  function message(value,error=false){
    $('#message').textContent=value;
    $('#message').classList.toggle('error',error);
  }
  function switchView(resume){
    const src=resume?siteSrc.replace('index.html','resume.html'):siteSrc;
    $('#view').textContent=resume?'View portfolio':resumeLabel;
    if(frame.getAttribute('src')!==src)frame.src=src;
    else preview();
  }
  window.addEventListener('message',ev=>{
    if(ev.source!==frame.contentWindow || ev.origin!==(location.protocol==='file:'?'null':location.origin)) return;
    if(ev.data?.type==='sp-resume')switchView(true);
    if(ev.data?.type==='sp-site')switchView(false);
  });
  function preview(){
    const section=tab==='person'&&field==='about'?'about':
      tab==='person'&&['looking','email'].includes(field)?'contact':anchors[tab];
    frame.contentWindow.postMessage({type:'sp-preview',profile:data,section,tab,index,field},location.protocol==='file:'?'*':location.origin);
  }
  function changed(){
    dirty=true;
    version++;
    try{
      // Keep a previously recovered session available until the owner restores or saves.
      if(!recovered)localStorage.setItem(storage,JSON.stringify(data));
      $('#restore').hidden=false;
      message(recovered?'A previous draft is available. Save this version or restore the older draft.':'Draft saved in this browser. Save profile to keep a permanent copy.');
    }catch{message('Browser storage is unavailable. Save a file before closing.',true)}
    clearTimeout(timer);
    timer=setTimeout(preview,180);
  }
  function inputRow(key,item,i){
    const title=fields[tab][key]+(required[tab].includes(key)?' *':'');
    const attr=`data-index="${i}" data-field="${key}"${required[tab].includes(key)?' required':''}`;
    const value=e(item[key]);
    const input=long.includes(key)?`<textarea ${attr} rows="${['about','approach','description','body'].includes(key)?5:3}">${value}</textarea>`:`<input ${attr} type="text" value="${value}">`;
    const picker=['path','cover'].includes(key)?`<label class="picker">Choose from dist/assets<input data-for="${key}" data-index="${i}" type="file" accept=".webp,.png,.jpg,.jpeg,.avif"></label>`:'';
    return `<label>${e(title)}${help[key]?'<small>'+e(help[key])+'</small>':''}${input}</label>${picker}`;
  }
  function draw(open=-1){
    index=open;
    field='';
    $('#tabs').innerHTML=Object.entries(labels).map(([key,name])=>`<button data-tab="${key}" aria-pressed="${key===tab}">${name}</button>`).join('');
    const single=tab==='person',items=single?[data.person]:data[tab];
    const keys=Object.keys(fields[tab]).filter(k=>!single||!['github','linkedin','portrait'].includes(k));
    $('#fields').innerHTML=`<p>${hints[tab]||'Use Social links and Photos to update your public profiles and portrait.'} Required fields have an asterisk.</p>`+items.map((item,i)=>{
      const inputs=keys.map(k=>inputRow(k,item,i)).join('');
      if(single) return inputs;
      return `<details data-row="${i}" ${open===i?'open':''}><summary>${e(item[keys[0]]||'New entry')}</summary>${inputs}
        <div class="row"><button data-op="up" ${i===0?'disabled':''}>Move up</button><button data-op="down" ${i===items.length-1?'disabled':''}>Move down</button><button data-op="remove">Remove</button></div>
      </details>`;
    }).join('')+(single?'':'<button class="btn primary" id="add">Add entry</button>');
    if(open>=0&&!single){
      const first=$(`details[data-row="${open}"] [data-field]`);
      first?.focus();
    }else $('.panel').scrollTop=0;
    preview();
  }
  $('#tabs').onclick=ev=>{
    if(!ev.target.dataset.tab)return;
    tab=ev.target.dataset.tab;
    switchView(tab==='resume');
    draw();
    $(`[data-tab="${tab}"]`).focus({preventScroll:true});
  };
  $('#fields').addEventListener('focusin',ev=>{
    const target=ev.target;
    if(!target.dataset.field)return;
    index=Number(target.dataset.index);
    field=target.dataset.field;
    if(tab==='person')switchView(field==='resumeSummary');
    else preview();
  });
  $('#fields').oninput=ev=>{
    const target=ev.target;
    if(!target.dataset.field)return;
    field=target.dataset.field;
    index=Number(target.dataset.index);
    const row=tab==='person'?data.person:data[tab][index];
    row[field]=target.value;
    target.removeAttribute('aria-invalid');
    if(tab!=='person'&&field===Object.keys(fields[tab])[0])target.closest('details').querySelector('summary').textContent=row[field]||'New entry';
    changed();
  };
  $('#fields').onchange=ev=>{
    const input=ev.target;
    if(!input.dataset.for||!input.files.length)return;
    const path='assets/'+input.files[0].name;
    input.value='';
    if(!UI.asset(path)){message('Use a WebP, PNG, JPG or AVIF file. Use letters, numbers, dashes or underscores in the filename.',true);return;}
    const target=input.closest('details').querySelector(`[data-field="${input.dataset.for}"]`);
    target.value=path;
    target.dispatchEvent(new Event('input',{bubbles:true}));
    message('Using '+path+'. Make sure this file is in dist/assets. The picker only sets its path.');
  };
  $('#fields').onclick=ev=>{
    const list=data[tab];
    if(ev.target.closest('summary')){
      index=Number(ev.target.closest('details').dataset.row);
      field='';
      preview();
      return;
    }
    if(ev.target.id==='add'){
      list.push(Object.fromEntries(Object.keys(fields[tab]).map(k=>[k,''])));
      draw(list.length-1);changed();return;
    }
    const op=ev.target.dataset.op;if(!op)return;
    const i=Number(ev.target.closest('details').dataset.row);
    if(op==='remove'){
      if(!confirm('Remove this entry from your working draft?'))return;
      list.splice(i,1);draw();
      ($(`details[data-row="${Math.min(i,list.length-1)}"] summary`)||$('#add')).focus();
    }else{
      const other=i+(op==='up'?-1:1);
      [list[other],list[i]]=[list[i],list[other]];
      draw(other);
    }
    changed();
  };
  function showError(err){
    if(err.tab){
      tab=err.tab;
      switchView(tab==='resume');
      draw(err.index);
      const input=$(`[data-index="${err.index}"][data-field="${err.field}"]`);
      input?.setAttribute('aria-invalid','true');
      input?.focus();
    }
    message(err.message,true);
  }
  function download(src){
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([src],{type:'text/javascript;charset=utf-8'}));
    a.href=url;a.download='profile.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);
    message('Replace dist/profile.js with the download. Check its filename, then run node tools/package.mjs before sharing.');
  }
  async function save(direct){
    const started=version;
    let src;
    try{
      src=serialize(compact(data));
      if(!direct||!window.showSaveFilePicker){download(src);return;}
      const handle=await showSaveFilePicker({suggestedName:'profile.js'});
      if(handle.name!=='profile.js')throw Error('Use the exact filename profile.js inside dist.');
      const writer=await handle.createWritable();
      try{await writer.write(src);await writer.close()}
      catch(err){await writer.abort().catch(()=>{});throw err;}
      if(await (await handle.getFile()).text()!==src)throw Error('Could not verify the saved file. Check it before redeploying.');
      if(started!==version){message('Earlier version saved. Save again for the newest changes.');return;}
      dirty=false;
      recovered=null;
      try{localStorage.removeItem(storage);$('#restore').hidden=true;}catch{}
      message('Saved and verified profile.js. Check it is in dist, then run node tools/package.mjs to update the release.'+(UI.resumePdf?' Your supplied PDF stays unchanged.':''));
    }catch(err){
      if(err.name==='AbortError'){message('Save cancelled. Your draft is still here.');return;}
      if(src&&['SecurityError','NotAllowedError'].includes(err.name)){download(src);return;}
      showError(err);
    }
  }
  $('#save').onclick=()=>save(true);
  $('#download').onclick=()=>save(false);
  $('#import').onclick=()=>$('#file').click();
  $('#file').onchange=async ev=>{
    const f=ev.target.files[0];if(!f)return;
    try{
      const incoming=editable(parse(await f.text()));
      if(dirty&&!confirm('Replace current changes with the selected file?'))return;
      data=incoming;draw();changed();
    }catch(err){message('Could not load this file. '+err.message,true)}
    finally{ev.target.value=''}
  };
  try{
    recovered=localStorage.getItem(storage);
    if(recovered===JSON.stringify(data))recovered=null;
    $('#restore').hidden=!recovered;
    if(recovered)message('A previous draft is available. Use Restore draft to continue working on it.');
  }catch{}
  $('#restore').onclick=()=>{
    try{
      const d=editable(JSON.parse(recovered||localStorage.getItem(storage)));
      if(!confirm('Replace this view with the last draft saved in this browser?'))return;
      recovered=null;
      data=d;draw();changed();message('Restored local draft. Review and save profile.js.');
    }catch{message('No readable draft found. Load your last profile.js instead.',true)}
  };
  $('#view').onclick=()=>switchView(frame.getAttribute('src')===siteSrc);
  $('#mobile').onclick=ev=>ev.target.setAttribute('aria-pressed',String(frame.classList.toggle('phone')));
  $('#refresh').onclick=preview;
  frame.addEventListener('load',preview);
  window.addEventListener('beforeunload',ev=>{if(dirty){ev.preventDefault();ev.returnValue=''}});
  draw();
})();
