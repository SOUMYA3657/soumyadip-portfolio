// Windows 11 includes bsdtar with ZIP support. No shell, installation or network needed.
import {execFileSync} from 'node:child_process';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';

await import('./refresh.mjs');
await import('./check.mjs');
const stamp=new Date().toISOString().replace(/\D/g,'').slice(0,14);
const archive=resolve('Portfolio-publish-'+stamp+'.zip');
assert(!existsSync(archive),'This ZIP already exists. Try again in a moment.');
const tar=process.platform==='win32'?join(process.env.SystemRoot,'System32','tar.exe'):'bsdtar';
const entries=readdirSync('dist',{recursive:true,withFileTypes:true});
const files=entries.filter(e=>e.isFile()).map(e=>join(e.parentPath??e.path,e.name).slice(5).replaceAll('\\','/')).sort();
execFileSync(tar,['--format','zip','-cf',archive,'-C','dist',...files]);
const bundled=execFileSync(tar,['-tf',archive],{encoding:'utf8'}).trim().split(/\r?\n/).sort();
assert.deepEqual(bundled,files,'ZIP paths differ from the checked public folder.');
assert.equal(readFileSync(archive).subarray(0,2).toString(),'PK');
console.log('Website bundle created at '+archive);
