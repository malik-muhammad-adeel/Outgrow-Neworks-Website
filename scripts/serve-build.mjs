import { readFile } from 'node:fs/promises';
import path from 'node:path';
export async function serveBuild(context) {
 await context.route('**/*', async route => {
  const url=new URL(route.request().url());let pathname=decodeURIComponent(url.pathname);let file, type;
  if(url.hostname!=='127.0.0.1')return route.abort();
  if(pathname.startsWith('/_next/image'))pathname=new URL(url.searchParams.get('url'),url).pathname;
  const ext=path.extname(pathname);const types={'.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2'};
  if(pathname.startsWith('/_next/static/'))file=path.join('.next',pathname.replace('/_next/',''));
  else if(ext && !['.xml','.txt'].includes(ext))file=path.join('public',pathname);
  else { const name=pathname==='/'?'index':pathname.slice(1); const rsc=route.request().headers()['rsc']==='1';file=path.join('.next/server/app',`${name}.${rsc?'rsc':'html'}`);type=rsc?'text/x-component':'text/html'; }
  try {const body=await readFile(file);await route.fulfill({status:200,contentType:type||types[ext]||'application/octet-stream',body});}catch { try {const body=await readFile(path.join('.next/server/app',pathname.slice(1)+'.body'));await route.fulfill({status:200,body});}catch{await route.fulfill({status:404,body:'Missing local build artifact'});} }
 });
}
