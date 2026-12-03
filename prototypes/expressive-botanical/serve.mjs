import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const workspace=path.resolve(root,'../..');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ttf':'font/ttf','.json':'application/json; charset=utf-8','.md':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end('Read-only prototype');return;}
 let url;
 try{url=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400);res.end();return;}
 let base=root,relative=url==='/'?'index.html':url.slice(1);
 if(url.startsWith('/images/')||url.startsWith('/brand/'))base=path.join(workspace,'public');
 else if(url.startsWith('/fonts/')){base=path.join(workspace,'src/assets/fonts');relative=url.slice(7);}
 else if(url.startsWith('/shots/')){base=path.join(workspace,'tmp/expressive-phase2/shots');relative=url.slice(7);}
 const file=path.resolve(base,relative);
 if(file!==base&&!file.startsWith(base+path.sep)){res.writeHead(403);res.end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isFile()){
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
  if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);
 }else if(!path.extname(url)){
  res.writeHead(302,{Location:`http://127.0.0.1:3000${url}`});res.end();
 }else{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Berkas tidak ditemukan');}
}).listen(4173,'127.0.0.1',()=>console.log('Prototype comparison: http://127.0.0.1:4173'));
