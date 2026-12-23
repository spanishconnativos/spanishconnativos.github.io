(function(){
'use strict';
const id='G-M6CF56VGQF', key='scn_analytics_consent_v2';
const en=document.documentElement.lang.toLowerCase().startsWith('en');
const t=en?['Privacy settings','We use optional analytics cookies to understand how our website is used. You can accept or decline and change your choice at any time.','Accept','Decline']:['Preferencias de privacidad','Usamos cookies de análisis opcionales para entender cómo se utiliza nuestro sitio. Puedes aceptar o rechazar y cambiar tu decisión en cualquier momento.','Aceptar','Rechazar'];
window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments);};
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
let enabled=false;
function read(){try{return localStorage.getItem(key);}catch(e){return null;}}
function save(v){try{localStorage.setItem(key,v);}catch(e){}}
function enable(){if(enabled)return;enabled=true;window['ga-disable-'+id]=false;gtag('consent','update',{analytics_storage:'granted'});gtag('js',new Date());gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);}
function clear(){document.cookie.split(';').forEach(function(c){const n=c.split('=')[0].trim();if(n==='_ga'||n.startsWith('_ga_')){['','; domain='+location.hostname].forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/'+d;});}});}
const panel=document.createElement('section');panel.className='scn-privacy-panel';panel.setAttribute('aria-label',t[0]);
const p=document.createElement('p');p.textContent=t[1];panel.appendChild(p);
function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);return b;}
const settings=button(t[0],function(){panel.hidden=false;accept.focus();});settings.className='scn-privacy-settings';
const accept=button(t[2],function(){save('accepted');panel.hidden=true;enable();settings.focus();});
const decline=button(t[3],function(){save('declined');window['ga-disable-'+id]=true;if(enabled)gtag('consent','update',{analytics_storage:'denied'});clear();panel.hidden=true;if(enabled)location.reload();else settings.focus();});
panel.append(accept,decline);document.body.append(panel);const footer=document.querySelector('footer');(footer||document.body).appendChild(settings);
const choice=read();panel.hidden=choice==='accepted'||choice==='declined';if(choice==='accepted')enable();else if(choice==='declined')clear();
})();