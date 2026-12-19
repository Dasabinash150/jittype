const ID='G-1WTWNDZ794';
const KEY='jittype-analytics-consent';
export function preference(){try{return localStorage.getItem(KEY)||''}catch{return ''}}
export function loadAnalytics(){
 if(preference()!=='allow'||document.getElementById('jittype-ga'))return;
 window['ga-disable-'+ID]=false;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());
 window.gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,cookie_prefix:'jittype',page_location:location.origin+location.pathname});
 const tag=document.createElement('script');tag.id='jittype-ga';tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(tag);
}
export function setPreference(value){
 try{localStorage.setItem(KEY,value)}catch{return false}
 if(value==='allow')loadAnalytics();
 else {window['ga-disable-'+ID]=true;}
 return true;
}
