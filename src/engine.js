export function metrics(target, typed, attempts, errors, seconds) {
 const chars=Array.from(typed), expected=Array.from(target);
 const correct=chars.reduce((n,c,i)=>n+Number(c===expected[i]),0);
 const minutes=seconds/60;
 return {wpm:minutes>0?Math.round(correct/5/minutes):0,raw:minutes>0?Math.round(chars.length/5/minutes):0,accuracy:attempts?Math.round((attempts-errors)/attempts*100):100,correct,incorrect:chars.length-correct,attempts,errors};
}
export function track(target,previous,next,stats){
 let i=0;while(i<previous.length&&i<next.length&&previous[i]===next[i])i++;
 let attempts=stats.attempts,errors=stats.errors,weak={...stats.weak};
 for(let j=i;j<next.length;j++){attempts++;if(next[j]!==target[j]){errors++;let k=target[j]??'extra';weak[k]=(weak[k]||0)+1;}}
 return {attempts,errors,weak};
}
export function readHistory(storage){try{return JSON.parse(storage.getItem('jittype-history')||'[]').filter(x=>Number.isFinite(x.wpm));}catch{return [];}}
export function saveHistory(storage,entry){const list=[entry,...readHistory(storage)].slice(0,200);try{storage.setItem('jittype-history',JSON.stringify(list));}catch{}return list;}
