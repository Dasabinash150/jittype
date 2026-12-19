import test from 'node:test';
import assert from 'node:assert/strict';
import {loadAnalytics,setPreference,preference} from './analytics.js';
test('analytics opt-in, single load, and disabling on withdrawal',()=>{
 const data=new Map(),elements=new Map();
 globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 globalThis.document={getElementById:id=>elements.get(id),createElement:()=>({}),head:{appendChild:el=>elements.set(el.id,el)}};
 globalThis.window={};globalThis.location={origin:'https://type.jitcoder.in',hostname:'type.jitcoder.in',pathname:'/about/'};
 assert.equal(preference(),'');loadAnalytics();assert.equal(elements.size,0);
 assert.equal(setPreference('deny'),true);loadAnalytics();assert.equal(elements.size,0);
 assert.equal(setPreference('allow'),true);assert.equal(elements.size,1);assert.match(elements.get('jittype-ga').src,/G-1WTWNDZ794$/);
 loadAnalytics();assert.equal(elements.size,1);
 assert.equal(setPreference('deny'),true);assert.equal(window['ga-disable-G-1WTWNDZ794'],true);
 elements.clear();loadAnalytics();assert.equal(elements.size,0);
});
