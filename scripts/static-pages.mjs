import {readFile,writeFile,mkdir} from 'node:fs/promises';
const shell=await readFile('dist/index.html','utf8');
const pages=[
['','Free Typing Speed Test & Practice','Take free online typing tests from 15 seconds to 10 minutes. Measure WPM, accuracy and mistakes.'],
['lessons','Free English Typing Lessons','Practise home row, top row, bottom row, common words, punctuation and numbers with guided typing drills.'],
['exam-practice','Government Exam Typing Practice','Practise original SSC-style, Odisha recruitment-style and office data entry passages. Not official exam material.'],
['code-typing','Programming Typing Practice','Practise typing Python, C, Java, JavaScript and SQL code with indentation and symbols.'],
['progress','Typing Progress and WPM History','Track typing speed, accuracy and completed practice sessions locally on your device.']];
for(const [path,title,description] of pages){
const dir='dist/'+path;await mkdir(dir,{recursive:true});const html=shell.replace(/<title>.*?<\/title>/,'<title>'+title+' | JitType</title>').replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+description+'"/>').replace('</head>','<link rel="canonical" href="https://typing.jitcoder.in/'+(path?path+'/':'')+'"/>'+ (path==='progress'?'<meta name="robots" content="noindex"/>':'')+'</head>').replace('<div id="root"></div>','<div id="root"><main><h1>'+title+'</h1><p>'+description+'</p><nav>'+pages.map(([p,t])=>'<a href="/'+(p?p+'/':'')+'">'+t+'</a> ').join('')+'</nav></main></div>');await writeFile(dir+'/index.html',html);}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.filter(([p])=>p!=='progress').map(([p])=>'<url><loc>https://typing.jitcoder.in/'+(p?p+'/':'')+'</loc></url>').join('')+'</urlset>');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://typing.jitcoder.in/sitemap.xml\n');
