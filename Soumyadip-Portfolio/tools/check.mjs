// Run with Node 20 or later. No installation or network required.
import { readFileSync as read, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import {pages} from './metadata.mjs';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
globalThis.window=globalThis;
await import('../dist/shared.js');
await import('../owner/schema.js');
const source=read('dist/profile.js','utf8');
assert.match(source,/^\s*window\.PORTFOLIO\s*=/);
const d=Schema.parse(source);
assert.deepEqual(Schema.parse(Schema.serialize(d)),d);
const expanded=Schema.editable(d);
assert.deepEqual(Schema.editable(Schema.compact(expanded)),expanded);
const extension=structuredClone(expanded);
extension.socials=[{name:'LinkedIn',url:'https://example.org/in'},{name:'GitHub',url:'https://example.org/git'}];
extension.photos=[{path:'assets/photo.jpg',alt:'Portrait'},{path:'assets/scene.webp',alt:'Landscape'}];
extension.facts=[{name:'Interest',value:'Design'}];
extension.resume=[{name:'Publications',body:'A paper'}];
assert.deepEqual(Schema.editable(Schema.parse(Schema.serialize(Schema.compact(extension)))),extension);
const original=structuredClone(d);
for(const prop of ['photos','socials','facts','resume'])delete original[prop];
original.person.github='https://github.com/example';
original.person.linkedin='https://www.linkedin.com/in/example/';
original.person.portrait='assets/portrait.jpg';
assert.deepEqual(Schema.compact(Schema.editable(original)),original);
assert.equal(UI.safeWeb('javascript:alert(1)'),'');
assert.equal(UI.safeWeb('data:text/html,123'),'');
assert.equal(UI.safeWeb('https://test:password@example.com/'),'');
assert.equal(UI.asset('assets/../test.png'),'');
assert.equal(UI.escape('<img onerror="x">'),'&lt;img onerror=&quot;x&quot;&gt;');
assert.throws(()=>Schema.parse('window.PORTFOLIO = {}; alert(1);'));
for(const set of [x=>x.projects.push(x.projects[0]),x=>x.person.email='bad',x=>x.projects[0].repo='file:///bad',x=>x.jobs[0].organization='',x=>x.socials[0].url='http://example.org',x=>x.photos[0].path='../photo.jpg']){
  const bad=structuredClone(extension);
  bad.projects=[{...Object.fromEntries(Object.keys(Schema.fields.projects).map(k=>[k,''])),name:'Test',category:'Tools',summary:'Utility'}];
  bad.jobs=[{title:'Test',period:'Dates',organization:'Test',description:'',tools:''}];
  set(bad);assert.throws(()=>Schema.check(bad));
}
const index=read('dist/index.html','utf8'),resume=read('dist/resume.html','utf8');
const generated=pages(d,index,resume);
assert.ok(index===generated.index&&resume===generated.resume,'Public metadata or résumé is stale. Run node tools/refresh.mjs.');
assert.match(resume,/data-revision="[0-9a-f]{64}"/);
const pdf=read('dist/resume.pdf');
assert.ok(pdf.subarray(0,5).equals(Buffer.from('%PDF-'))&&pdf.includes(Buffer.from('%%EOF')),'Invalid résumé PDF');
if(UI.resumePdf){
  assert.match(UI.resumePdf,/^[\w .-]+\.pdf$/i);
  assert.ok(resume.includes('data-revision="'+createHash('sha256').update(pdf).digest('hex')+'"'),'Supplied PDF revision mismatch');
}
const escaped=structuredClone(d);
escaped.person.name='</script><img onerror="bad">';
const sample=pages(escaped,index,resume,'https://example.org/site/');
assert(!sample.index.includes(escaped.person.name)&&sample.index.includes('https://example.org/site/assets/day.webp'));
function walk(root){
  return readdirSync(root,{withFileTypes:true}).flatMap(f=>{
    assert(!f.isSymbolicLink(),'Unexpected symlink '+f.name);
    const path=join(root,f.name);
    return f.isDirectory()?walk(path):[path];
  });
}
const files=walk('dist');
const publicFiles=new Set(['index.html','profile.js','app.js','shared.js','resume.html','resume.js','style.css','theme.js','resume.pdf',
  ...['case','folder','heart','mark','star','wave'].map(x=>'assets/'+x+'.svg'),
  ...['day','night','stories'].map(x=>'assets/'+x+'.webp'),
  ...['DMMono_400Regular.woff','DMSans_400Regular.woff','DMSans_700Bold.woff','SpaceGrotesk_700Bold.woff','dm-mono-LICENSE.txt','dm-sans-LICENSE.txt','space-grotesk-LICENSE.txt'].map(x=>'assets/fonts/'+x),
  ...[...UI.photos(d).map(x=>x.path),...d.projects.map(x=>x.cover)].filter(UI.asset)
]);
for(const f of [...files,...walk('owner')]){
  if(f.endsWith('.js'))new Script(read(f,'utf8'),{filename:f});
}
for(const f of files){
  assert(publicFiles.delete(f.slice(5).replaceAll('\\','/')),'Unexpected or unused public file '+f+'. Move private and unused files outside dist.');
  assert(statSync(f).size>0,'Empty file '+f);
}
assert.equal(publicFiles.size,0,'Missing public files '+[...publicFiles].join(', '));
const paths=new Set(['assets/mark.svg','assets/wave.svg','assets/folder.svg','assets/case.svg','assets/star.svg','assets/heart.svg']);
for(const f of ['index.html','resume.html','style.css']){
  const text=read('dist/'+f,'utf8');
  for(const m of text.matchAll(/(?:href="|src="|url\()([^")]+)["\)]/g)){
    if(!/^(?:https:|mailto:|#)/.test(m[1]))paths.add(m[1]);
  }
}
for(const p of [...UI.photos(d).map(x=>x.path),...d.projects.map(p=>p.cover)])if(UI.asset(p))paths.add(p);
for(const path of paths)assert(existsSync('dist/'+path),'Missing asset '+path);
for(const path of ['editor.html','owner/editor.js','owner/schema.js','owner/editor.css'])assert(existsSync(path),path);
const bytes=files.reduce((a,f)=>a+statSync(f).size,0);
console.log(`PASS · ${d.projects.length} projects, ${d.jobs.length} roles, ${d.skills.length} skill groups, ${paths.size} local references, ${files.length} public files, ${(bytes/1024).toFixed(0)} KiB.`);
console.log('PASS · syntax, old and new profile round-trips, required fields, unique project URLs, escaping, public files, metadata and PDF revision.');
