'use strict';
// Shared validation for the offline editor and the dependency-free Node checks.
globalThis.Schema = (() => {
  const fields={
    person:{name:'Full name',brand:'Short name',headline:'Headline',intro:'Introduction',location:'Public location',email:'Public email',github:'GitHub URL',linkedin:'LinkedIn URL',portrait:'Portrait file',about:'About me',looking:'Opportunities / contact',resumeSummary:'Résumé summary'},
    projects:{name:'Name',category:'Category',summary:'One-sentence description',tools:'Tools',problem:'The problem',approach:'What I built',result:'What I checked',repo:'Repository URL',evidence:'Evidence or notes URL',demo:'Live demo URL',cover:'Artwork'},
    jobs:{title:'Role',organization:'Organization',period:'Dates',description:'What you did',tools:'Tools'},
    skills:{area:'Skill group',items:'Skills'},
    education:{degree:'Degree or class',school:'Institution',years:'Years'},
    certifications:{name:'Certificate name',issuer:'Issuer',url:'Verification URL'},
    ideas:{name:'Concept',event:'Hackathon',summary:'Description'},
    facts:{name:'Label',value:'Detail'},
    socials:{name:'Link name',url:'Web address'},
    photos:{path:'Image file',alt:'Description'},
    resume:{name:'Section heading',body:'Résumé text'}
  };
  const optional=['facts','socials','photos','resume'];
  const labels={person:'Profile',facts:'About details',socials:'Social links',photos:'Photos',projects:'Projects',jobs:'Experience',skills:'Skills',education:'Education',certifications:'Certificates',ideas:'Hackathons',resume:'Résumé'};
  const required={person:['name','brand','headline'],projects:['name','category','summary'],jobs:['title','organization','period'],skills:['area','items'],education:['degree','school'],certifications:['name'],ideas:['name','summary'],facts:['name','value'],socials:['name','url'],photos:['path'],resume:['name','body']};
  const urls=['github','linkedin','url','repo','demo','evidence'];
  function invalid(message,tab,index,field){
    throw Object.assign(new Error(message),{tab,index,field});
  }
  // Drafts may be incomplete, but must always have the expected object shape.
  function check(data,{draft=false}={}) {
    if(!data || typeof data!=='object' || Array.isArray(data)) throw Error('Choose a portfolio profile file.');
    for(const key of Object.keys(data))if(!Object.hasOwn(fields,key))throw Error('Unexpected section '+key);
    const seen=new Set();
    for(const [key,group] of Object.entries(fields)){
      if(optional.includes(key)&&!Object.hasOwn(data,key))continue;
      const list=key==='person'?[data.person]:data[key];
      if(!Array.isArray(list))throw Error('Missing section '+labels[key]);
      list.forEach((item,i)=>{
        const label=labels[key]+' '+(i+1);
        const error=(field,message)=>invalid(message,key,i,field);
        if(!item || typeof item!=='object' || Array.isArray(item))throw Error('Invalid entry in '+label);
        for(const prop of Object.keys(item))if(!Object.hasOwn(group,prop))throw Error('Unknown field in '+label);
        for(const [field,caption] of Object.entries(group)){
          const v=item[field];
          if(typeof v!=='string')throw Error('Missing '+caption+' in '+label+'.');
          if(draft)continue;
          if(required[key].includes(field)&&!v.trim())error(field,'Complete '+caption+' in '+label+'.');
          if(urls.includes(field)&&v&&!UI.safeWeb(v))error(field,'Use an https:// link for '+caption+' in '+label+'.');
          if(field==='email'&&v&&!UI.validMail(v))error(field,'Check the email address.');
          if(['portrait','path'].includes(field)&&v&&!UI.asset(v))error(field,'Use an image path such as assets/photo.webp.');
          if(field==='cover'&&v&&!['hand','ship','harbor'].includes(v)&&!UI.asset(v))error(field,'Check artwork in '+label+'.');
          if(key==='photos'&&i>0&&field==='alt'&&!v.trim())error(field,'Describe this additional photo.');
        }
        if(!draft&&key==='projects'){
          const slug=UI.projectKey(item.name);
          if(seen.has(slug))error('name','Give each project a unique name. Check '+item.name+'.');
          seen.add(slug);
        }
      });
    }
    if(data.socials&&(data.person.github||data.person.linkedin))throw Error('Use social links or the original profile URLs, not both.');
    if(data.photos&&data.person.portrait)throw Error('Use photos or the original portrait field, not both.');
    return data;
  }
  function editable(source) {
    const d=structuredClone(check(source,{draft:true}));
    d.socials=UI.socialLinks(d);
    d.photos=UI.photos(d);
    d.person.github=d.person.linkedin=d.person.portrait='';
    d.facts??=[];
    d.resume??=[];
    return d;
  }
  function compact(source) {
    const d=structuredClone(check(source));
    if(d.socials){
      const names=d.socials.map(x=>x.name);
      if(names.length<=2&&names.every((name,i)=>name==='GitHub'?i===0:name==='LinkedIn'&&i===names.length-1)){
        for(const x of d.socials)d.person[x.name.toLowerCase()]=x.url;
        delete d.socials;
      }
    }
    if(d.photos&&d.photos.length<=1&&!d.photos[0]?.alt){
      d.person.portrait=d.photos[0]?.path||'';
      delete d.photos;
    }
    for(const key of optional)if(d[key]?.length===0)delete d[key];
    return d;
  }
  const parse = raw => check(JSON.parse(raw.trim().replace(/^window\.PORTFOLIO\s*=\s*/,'').replace(/;$/,'')));
  const serialize = d => 'window.PORTFOLIO = '+JSON.stringify(check(d),null,2)+';\n';
  return {labels,fields,required,check,parse,serialize,editable,compact};
})();
