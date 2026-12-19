import test from 'node:test';
import assert from 'node:assert/strict';
import {allPages,practicePages,currentPage,pagePath,SITE} from './pages.js';
import {makeTarget} from './content.js';
test('all page paths are unique and resolve with or without trailing slash',()=>{
 assert.equal(SITE,'https://type.jitcoder.in');
 assert.equal(new Set(allPages.map(p=>p.slug)).size,allPages.length);
 for(const p of allPages){assert.equal(currentPage(pagePath(p.slug)),p);assert.equal(currentPage(pagePath(p.slug).replace(/\/$/,'')),p)}
});
test('SEO practice pages initialize valid and nonempty exercises',()=>{
 for(const p of practicePages){assert.ok(['test','exam','lesson','code'].includes(p.view));assert.ok([15,30,60,120,300,600].includes(p.duration));assert.ok(makeTarget(p.mode,p.kind).length>0);assert.ok(p.sections.length>=2);}
});
