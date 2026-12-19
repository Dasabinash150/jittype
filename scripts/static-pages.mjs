import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {SITE,allPages,practicePages,infoPages,pagePath,CONTACT_EMAIL} from '../src/pages.js';
const shell=await readFile('dist/index.html','utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const links=pages=>pages.map(p=>'<a href="'+pagePath(p.slug)+'">'+esc(p.title)+'</a>').join(' · ');
for(const p of allPages){
 const dir='dist/'+p.slug;await mkdir(dir,{recursive:true});
 const canonical=SITE+pagePath(p.slug);
 const sections=(p.sections||[]).map(([h,b])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(b)+'</p></section>').join('');
 const extra=p.slug==='contact'?'<p>'+(CONTACT_EMAIL?'<a href="mailto:'+esc(CONTACT_EMAIL)+'">'+esc(CONTACT_EMAIL)+'</a> ':'')+'<a href="https://jitcoder.in/">Visit JitCoder</a></p>':p.slug==='privacy-policy'?'<p><a href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</a> · <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a> · <a href="/contact/">Contact Us</a></p>':'';
 const content='<main><h1>'+esc(p.title)+'</h1><p>'+esc(p.description)+'</p>'+sections+extra+(p.view==='info'?'':'<p>Enable JavaScript to use the interactive typing tool.</p>')+'<nav aria-label="Practice pages">'+links([...allPages.filter(x=>!x.noindex&&x.view!=='info')])+'</nav><footer>'+links(infoPages)+'</footer></main>';
 const html=shell.replace(/<title>.*?<\/title>/,'<title>'+esc(p.title)+' | JitType</title>').replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+esc(p.description)+'"/>').replace('</head>','<link rel="canonical" href="'+canonical+'"/><meta property="og:title" content="'+esc(p.title)+' | JitType"/><meta property="og:description" content="'+esc(p.description)+'"/><meta property="og:url" content="'+canonical+'"/>'+(p.noindex?'<meta name="robots" content="noindex"/>':'')+'</head>').replace('<div id="root"></div>','<div id="root">'+content+'</div>');
 await writeFile(dir+'/index.html',html);
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+allPages.filter(p=>!p.noindex).map(p=>'<url><loc>'+SITE+pagePath(p.slug)+'</loc></url>').join('\n')+'\n</urlset>');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n');
await writeFile('dist/404.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | JitType</title></head><body><main><h1>Page not found</h1><p><a href="/">Return to JitType</a></p></main></body></html>');
