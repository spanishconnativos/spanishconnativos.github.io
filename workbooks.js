(() => {
"use strict";
const es=document.documentElement.lang==="es",lang=es?"es":"en";
const tr=(en,sp)=>es?sp:en;
const data=window.SCN_WORKBOOKS||[],upcoming=window.SCN_SURVIVAL_WORKBOOKS||[],config=window.SCN_PRICING;
const labels={listening:tr("Listening Workbooks","Comprensión auditiva"),reading:tr("Reading Workbooks","Lecturas por niveles"),bundles:tr("Workbook bundles","Paquetes")};
const el=id=>document.getElementById(id);
const shelf=el("bookshelf"),bundleShelf=el("bundle-shelf"),empty=el("catalog-empty"),count=el("catalog-count"),preview=el("book-preview"),coll=el("collection"),level=el("level"),search=el("catalog-search");
const previewMode=el("preview-phase"); // only included in the private offline preview, never in the published page
const publicEmail="alejandrajuarez064@gmail.com";
const promo=config.promotion;
const start=Date.parse(promo.startsAt),end=Date.parse(promo.endsAt);
const validSchedule=Number.isFinite(start)&&Number.isFinite(end)&&end>start;
const money=cents=>"$"+(cents/100).toFixed(2)+" USD";
const datefmt=new Intl.DateTimeFormat(lang==="es"?"es-MX":"en-US",{day:"numeric",month:"long",year:"numeric",timeZone:promo.timeZone});
const dateText=ms=>datefmt.format(new Date(ms));
const promoDates=validSchedule?dateText(start)+" – "+dateText(end-1):"";
const productOffers=config.productOffers||{};
const pricingBook=b=>productOffers[b.id]||config.individual[b.collection==="listening"?"listening":b.level];
const productPromo=(id)=>productOffers[id]?.promotion;
const dateRange=p=>({start:Date.parse(p.startsAt),end:Date.parse(p.endsAt)});
function promotionPhase(p,now){
 if(p.mode==="launch")return "active";
 const {start:from,end:until}=dateRange(p);
 if(p.mode!=="scheduled"||!Number.isFinite(from)||!Number.isFinite(until)||until<=from)return "regular";
 return now<from?"upcoming":now<until?"active":"regular";
}
const phaseForBook=(book,globalPhase,now)=>productPromo(book.id)?promotionPhase(productPromo(book.id),now):globalPhase;
const offerSignature=now=>[phaseAt(now),...Object.values(productOffers).map(x=>promotionPhase(x.promotion,now))].join("|");
function node(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function phaseAt(now){
 if(previewMode&&previewMode.value!=="actual")return previewMode.value;
 if(promo.mode==="launch")return "active";
 if(promo.mode!=="scheduled"||!validSchedule)return "regular";
 return now<start?"upcoming":now<end?"active":"regular";
}
function amount(p,phase){return phase==="active"?p.launch:p.regular}
let renderedPhase=null,lastPreviewButton=null;
function promotionBanner(phase){
 const banner=el("promotion-banner"),title=el("promotion-title"),detail=el("promotion-detail");
 if(phase==="regular"){
  const offer=productOffers["B1B2-EP01"],state=offer?promotionPhase(offer.promotion,Date.now()):"regular";
  banner.hidden=state==="regular";if(banner.hidden)return;
  const {start:from,end:until}=dateRange(offer.promotion);
  title.textContent=state==="active"?tr("María in Mexico · Launch offer","María en México · Oferta de lanzamiento"):tr("Coming January 3 · María in Mexico","Próximamente 3 de enero · María en México");
  detail.textContent=tr("B1–B2 Episode 01: ","B1–B2 Episodio 01: ")+money(offer.launch)+" · "+dateText(from)+" – "+dateText(until-1)+tr(" (Mexico City time)."," (hora de Ciudad de México).");
  return;
 }
 banner.hidden=false;
 if(phase==="upcoming"){
  title.textContent=tr("Launch offer begins December 19","La oferta de lanzamiento comienza el 19 de diciembre");
  if(validSchedule)title.textContent=tr("Launch offer begins ","La oferta comienza el ")+dateText(start);
  detail.textContent=tr("Promotional prices apply during ","Los precios promocionales se aplicarán durante ")+promoDates+tr(" (Mexico City time)."," (hora de Ciudad de México).");
 }else{
  title.textContent=tr("Launch offer","Oferta de lanzamiento");
  detail.textContent=validSchedule&&promo.mode==="scheduled"?tr("Available through ","Válida hasta el ")+dateText(end-1)+tr(" (Mexico City time)."," (hora de Ciudad de México)."):tr("Launch prices are currently active.","Los precios de lanzamiento están activos.");
 }
}
function images(book){
 const im=node("img");im.src=book.cover;im.alt=tr("Workbook cover: ","Portada: ")+book.title[lang];im.loading="lazy";im.width=850;im.height=1100;return im;
}
function showPreview(item,trigger){
 lastPreviewButton=trigger;
 const members=item.books||[item];
 el("preview-title").textContent=item.title[lang];
 el("preview-label").textContent=item.level+" · "+labels[item.collection];
 const pane=el("preview-excerpts");pane.replaceChildren(...members.map(book=>{
   const figure=node("figure","sample-figure"),im=node("img");im.src=book.preview;
   im.alt=tr("Sample page: ","Página de muestra: ")+book.title[lang];const cap=node("figcaption","",book.title[lang]);figure.append(im,cap);return figure;
 }));
 const feats=item.books?[tr("Two complete student workbooks in PDF format","Dos cuadernillos completos en formato PDF"),item.pages+tr(" pages in total"," páginas en total"),tr("Reading, vocabulary, grammar, conversation, writing and answer keys","Lectura, vocabulario, gramática, conversación, escritura y solucionarios")]:item.features[lang];
 el("preview-features").replaceChildren(...feats.map(x=>node("li","",x)));
 preview.showModal();
}
preview.querySelector(".preview-close").addEventListener("click",()=>preview.close());preview.addEventListener("click",e=>{if(e.target===preview)preview.close()});preview.addEventListener("close",()=>{if(lastPreviewButton&&document.contains(lastPreviewButton))lastPreviewButton.focus()});
function actionButtons(item){
 const actions=node("div","book-buttons"),p=node("button","button preview-button",item.books?tr("View both samples","Ver las dos muestras"):tr("View sample","Ver muestra"));
 p.type="button";p.addEventListener("click",()=>showPreview(item,p));
 const a=node("a","button",item.books?tr("Request bundle information","Solicitar información del paquete"):tr("Request workbook information","Solicitar información"));
 const subject="Spanish con Nativos — "+item.id+" — "+item.title[lang];
 const message=tr("Hello! I would like information about "+item.title[lang]+" ("+item.id+"). Thank you!","¡Hola! Me interesa recibir información sobre "+item.title[lang]+" ("+item.id+"). ¡Gracias!");
 a.href="mailto:"+publicEmail+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);
 actions.append(p,a);return actions;
}
function priceBlock(item,price,phase){
 const box=node("div","price-block"),current=amount(price,phase),caption=node("p","price-caption",phase==="active"?tr("Launch price","Precio de lanzamiento"):tr("Regular price","Precio regular")),priceLine=node("p","price-main",money(current));
 box.append(caption,priceLine);
 if(phase==="active"&&price.regular>price.launch){
  const previous=node("p","price-was");previous.append(node("s","",money(price.regular)),node("span","offer-saving",tr("Save vs. regular: ","Ahorro sobre precio regular: ")+money(price.regular-price.launch)));
  box.append(previous);
 } else if(phase==="upcoming"){
  box.append(node("p","price-next",tr("Launch price: ","Lanzamiento: ")+money(price.launch)));
 }
 if(item.books){
   const separate=item.books.reduce((sum,b)=>sum+amount(pricingBook(b),phase),0),saving=separate-current;
   if(saving>0)box.append(node("p","bundle-savings",tr("Save ","Ahorra ")+money(saving)+tr(" vs. individual workbooks"," frente a los cuadernillos por separado")));
   if(phase==="upcoming"){
      const launchSeparate=item.books.reduce((sum,b)=>sum+pricingBook(b).launch,0),launchSave=launchSeparate-price.launch;
      if(launchSave>0)box.append(node("p","bundle-savings",tr("Launch bundle savings: ","Ahorro de paquete en lanzamiento: ")+money(launchSave)));
   }
 }
 return box;
}
function card(item,phase){
 const isBundle=!!item.books,c=node("article","book-card"+(isBundle?" bundle-card":"")),cover=node("div","book-cover"+(isBundle?" paired-covers":""));
 cover.append(...(isBundle?item.books.map(images):[images(item)]));
 const info=node("div","book-info"),label=node("p","book-label",item.level+" · "+labels[item.collection]+" · "+item.pages+tr(" pages"," páginas")),
 title=node("h3","",item.title[lang]),sub=node("p","book-subtitle",isBundle?tr("2 PDF workbooks · Student Edition","2 cuadernillos PDF · Edición del estudiante"):item.subtitle[lang]),desc=node("p","book-desc",item.description[lang]);
 info.append(label,title,sub,desc,priceBlock(item,isBundle?item.price:pricingBook(item),phase),actionButtons(item));c.append(cover,info);return c;
}
// Made-to-order titles use the shared promotional pricing schedule and request by email.
function survivalCard(item,phase){
 const c=node("article","book-card survival-card"),cover=node("div","book-cover");
 cover.append(images(item));
 const info=node("div","book-info"),status=node("p","survival-status",tr("Available by request","Disponible bajo solicitud"));
 const label=node("p","book-label","A1–A2 · "+tr("Vol. ","Vol. ")+String(item.number).padStart(2,"0"));
 const title=node("h3","",item.title[lang]),sub=node("p","book-subtitle",item.subtitle[lang]),desc=node("p","book-desc",item.description[lang]);
 const actions=node("div","book-buttons"),a=node("a","button",tr("Request workbook","Solicitar cuadernillo"));
 const subject="SCN — Workbook request — "+item.id+" — "+item.title[lang];
 const price=config.individual.survival;
 const msg=tr("Hello Aly! I would like to request "+item.title[lang]+" ("+item.id+"). I saw the price of "+money(amount(price,phase))+". Please confirm the price and estimated delivery before payment. Thank you!","¡Hola, Aly! Quiero solicitar "+item.title[lang]+" ("+item.id+"). Vi el precio de "+money(amount(price,phase))+". ¿Me confirmas el precio y el plazo de entrega antes del pago? ¡Gracias!");
 a.href="mailto:"+publicEmail+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(msg);
 actions.append(a);info.append(status,label,title,sub,desc,priceBlock(item,price,phase),actions);c.append(cover,info);return c;
}
const bundles=config.bundles.map(b=>{
 const members=b.levels.map(l=>data.find(book=>book.collection==="reading"&&book.level===l)).filter(Boolean);
 return {id:b.id,levels:b.levels,level:b.levels.join(" + "),collection:"bundles",title:b.title,description:b.desc,price:b,books:members,pages:members.reduce((s,v)=>s+v.pages,0)};
}).filter(b=>b.books.length===2);
function render(){
 const now=Date.now(),phase=phaseAt(now);renderedPhase=offerSignature(now);promotionBanner(phase);
 const q=search.value.toLocaleLowerCase(lang).trim(),l=level.value,c=coll.value;
 const hits=b=>!q||[b.title[lang],b.title.en,b.title.es,b.level,b.description[lang],b.collection].join(" ").toLocaleLowerCase(lang).includes(q);
 const singles=data.filter(b=>(c==="all"||c==="available"||b.collection===c)&&(l==="all"||b.level===l||(b.levels||[]).includes(l))&&hits(b));
 const packs=bundles.filter(b=>(c==="all"||c==="available"||c==="bundles")&&(l==="all"||b.levels.includes(l))&&hits(b));
 const singleSection=el("single-section"),bundleSection=el("bundles"),survivalSection=el("survival-section"),survivalShelf=el("survival-shelf");
 const prospects=upcoming.filter(b=>(c==="all"||c==="survival")&&(l==="all"||b.levels.includes(l))&&hits(b));
 survivalSection.hidden=prospects.length===0;
 survivalShelf.replaceChildren(...prospects.map(b=>survivalCard(b,phase)));
 singleSection.hidden=singles.length===0;bundleSection.hidden=packs.length===0;
 shelf.replaceChildren(...singles.map(b=>card(b,phaseForBook(b,phase,now))));bundleShelf.replaceChildren(...packs.map(b=>card(b,phase)));
 empty.hidden=singles.length+packs.length+prospects.length!==0;
 const pieces=[];if(prospects.length)pieces.push(prospects.length+tr(prospects.length===1?" workbook by request":" workbooks by request",prospects.length===1?" cuadernillo bajo solicitud":" cuadernillos bajo solicitud"));if(singles.length)pieces.push(singles.length+tr(singles.length===1?" workbook":" workbooks",singles.length===1?" cuadernillo":" cuadernillos"));
 if(packs.length)pieces.push(packs.length+tr(packs.length===1?" bundle":" bundles",packs.length===1?" paquete":" paquetes"));
 count.textContent=pieces.join(" · ")||tr("No results","Sin resultados");
}
coll.addEventListener("change",render);level.addEventListener("change",render);search.addEventListener("input",render);
if(previewMode)previewMode.addEventListener("change",render);
el("reset-filters").addEventListener("click",()=>{coll.value="all";level.value="all";search.value="";render();coll.focus()});
for(const a of document.querySelectorAll("[data-show-collection]"))a.addEventListener("click",()=>{coll.value=a.dataset.showCollection;level.value="all";search.value="";render()});
const initial=new URLSearchParams(location.search).get("collection");if(["listening","reading","survival","available","bundles"].includes(initial))coll.value=initial;
const initialLevel=new URLSearchParams(location.search).get("level");if(["A1","A2","B1","B2","C1","C2"].includes(initialLevel))level.value=initialLevel;
render();
// Update an already-open page at date boundaries and whenever the tab regains focus.
const refresh=()=>{if(offerSignature(Date.now())!==renderedPhase)render()};
setInterval(refresh,15000);window.addEventListener("focus",refresh);document.addEventListener("visibilitychange",refresh);
})();
