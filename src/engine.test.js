import {test} from 'node:test';import assert from 'node:assert/strict';import {metrics,track,readHistory,saveHistory} from './engine.js';
test('standard five-character WPM, raw and accuracy',()=>assert.deepEqual(metrics('abcde','abxde',5,1,60),{wpm:1,raw:1,accuracy:80,correct:4,incorrect:1,attempts:5,errors:1}));
test('correction retains historical errors',()=>{let a=track('abc','','ax',{attempts:0,errors:0,weak:{}});a=track('abc','ax','a',a);a=track('abc','a','abc',a);assert.equal(a.attempts,4);assert.equal(a.errors,1);assert.equal(metrics('abc','abc',4,1,1).accuracy,75);assert.equal(a.weak.b,1);});
test('zero seconds and empty input are safe',()=>{assert.equal(metrics('abc','',0,0,0).wpm,0);assert.equal(metrics('abc','',0,0,0).accuracy,100)});
test('local history handles corruption',()=>{let v='bad';const s={getItem:()=>v,setItem:(_,x)=>v=x};assert.deepEqual(readHistory(s),[]);assert.equal(saveHistory(s,{wpm:42}).length,1);assert.equal(readHistory(s)[0].wpm,42)});
