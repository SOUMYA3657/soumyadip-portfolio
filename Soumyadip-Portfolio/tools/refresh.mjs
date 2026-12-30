// Optional offline release preparation. Run from the master copy with Node 20+.
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync,mkdtempSync,copyFileSync,rmSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join,resolve,sep} from 'node:path';
import {spawnSync} from 'node:child_process';
import {pages} from './metadata.mjs';
process.chdir(fileURLToPath(new URL('..',import.meta.url)));
globalThis.window=globalThis;
await import('../dist/shared.js');
await import('../owner/schema.js');
const profile=read('dist/profile.js','utf8');
if(!/^\s*window\.PORTFOLIO\s*=/.test(profile))throw Error('Save profile.js from the editor first.');
const data=Schema.parse(profile);
const next=pages(data,read('dist/index.html','utf8'),read('dist/resume.html','utf8'),process.argv[2]);
let folder;
function releaseFolder(){
  if(!folder){
    mkdirSync('backups',{recursive:true});
    folder=mkdtempSync(resolve('backups/release-'));
  }
  return folder;
}
function replacePublicFile(name,content){
  const path='dist/'+name;
  if(existsSync(path)){
    const previous=read(path);
    if(previous.equals(Buffer.from(content)))return;
    copyFileSync(path,join(releaseFolder(),'previous-'+name));
  }
  write(path,content);
}
function printProfile(){
  const candidates=process.platform==='win32'?
    [process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA].filter(Boolean)
      .flatMap(root=>['Google/Chrome/Application/chrome.exe','Microsoft/Edge/Application/msedge.exe'].map(file=>join(root,file))):
    ['/usr/bin/chromium','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  const browser=candidates.find(existsSync);
  if(!browser)throw Error('Install Chrome or Edge to regenerate the PDF. The site, editor and print view work without this release helper.');
  const folder=releaseFolder();
  const output=join(folder,'resume.pdf');
  const temp=join(folder,'browser');
  try{
    const result=spawnSync(browser,['--headless','--no-first-run','--disable-background-networking','--disable-extensions',
      '--user-data-dir='+temp,'--no-pdf-header-footer','--print-to-pdf='+output,
      pathToFileURL(resolve('dist/resume.html')).href],{windowsHide:true,timeout:45000,encoding:'utf8'});
    if(result.error||result.status!==0||!existsSync(output))throw Error(result.error?.message||result.stderr||'Unable to print résumé.');
    const pdf=read(output);
    if(pdf.length<5000 || !pdf.toString('ascii',0,5).startsWith('%PDF-'))throw Error('Check the printed résumé.');
    if(read('dist/profile.js','utf8')!==profile)throw Error('Profile changed during printing. Retry.');
    replacePublicFile('resume.pdf',pdf);
  }finally{
    if(temp.startsWith(resolve('backups')+sep)&&temp===join(folder,'browser'))rmSync(temp,{recursive:true,force:true,maxRetries:4});
  }
}
if(!UI.resumePdf)printProfile();
for(const page of ['index','resume'])replacePublicFile(page+'.html',next[page]);
console.log(UI.resumePdf?'Updated metadata. Kept the supplied résumé PDF.':'Updated metadata and generated the résumé PDF.');
