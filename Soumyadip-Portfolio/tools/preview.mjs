// Optional localhost preview for the source bundle. Never expose this server on the internet.
import {createServer} from 'node:http';
import {readFile,realpath} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {extname,join,sep} from 'node:path';
const root=await realpath(fileURLToPath(new URL('..',import.meta.url)));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff':'font/woff','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.avif':'image/avif'};
mime['.pdf']='application/pdf';
const port=8086,host='127.0.0.1';
createServer(async(req,res)=>{
  try{
    if(req.headers.host!==host+':'+port || !['GET','HEAD'].includes(req.method))throw Error();
    let route=new URL(req.url,'http://'+host).pathname;
    if(route==='/favicon.ico')route='/dist/assets/mark.svg';
    if(route==='/'){res.writeHead(302,{Location:'/dist/index.html'});res.end();return;}
    if(!/^\/(?:(?:dist|owner)\/[\w./-]+|editor\.html|tools\/layout-check\.html)$/.test(route)||route.includes('..'))throw Error();
    const type=mime[extname(route).toLowerCase()];
    const file=await realpath(join(root,route));
    if(!type||!file.startsWith(root+sep))throw Error();
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:bytes);
  }catch{res.writeHead(404);res.end('No such preview file.');}
}).listen(port,host,()=>{
  const url='http://'+host+':'+port;
  console.log('Portfolio  '+url+'/dist/index.html\nEditor     '+url+'/editor.html\nTests      '+url+'/tools/layout-check.html\nPress Ctrl+C to stop.');
});
