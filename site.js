/* SİTENİN ÇALIŞMASI. İçerik icerik.js'te, İngilizcesi ingilizce.js'te, görünüm stil.css'te. */
{
const $=i=>document.getElementById(i),m=$('m'),kok=document.documentElement,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kac=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let dil='tr';try{dil=localStorage.getItem('ada-dil')==='en'?'en':'tr'}catch{}
/* çeviri */
const bul=s=>{if(Object.hasOwn(EN,s))return EN[s];let q;if(q=/^yaklaşık (.+)$/.exec(s))return'approx. '+q[1];if(s.includes(', '))return s.split(', ').map(x=>Object.hasOwn(EN,x)?EN[x]:x).join(', ');return s};
const c=s=>dil==='en'&&s?bul(s):s??'',t=s=>kac(c(s));
const IS=Object.fromEntries(ISLER.map(i=>[i.id,i])),ALAN=Object.fromEntries(PROJELER),DOS=Object.fromEntries(DOSYALAR.map(d=>[d.id,d]));
const DIZI=[...CIZIMLER.map(g=>g[1]),...RESIMLER.map(g=>g[1])];
const buyukAdres=id=>`img/${id}.jpg`,kucuk=id=>`img/k/${id}.webp`;
const ad=i=>i.ad==='İsimsiz'?'':i.ad;
const kunye=i=>[i.teknik,i.olcu,i.yil].filter(Boolean).map(c).join(', ');
const ok=y=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${y<0?'M20 12H4M10 6l-6 6 6 6':'M4 12h16M14 6l6 6-6 6'}"/></svg>`;
const kare=k=>`<i class="kare" role="img" aria-label="${t(k[1])}" style="--u:url(${new URL('ap/'+k[0]+'.png',document.baseURI).href});--n:${k[2]};--w:${k[3]};--h:${k[4]}"></i>`;

/* parçalar */
const resim=id=>{const i=IS[id],a=ad(i);return`<a href="#is-${id}" style="--o:${i.oran}"><img src="${kucuk(id)}" alt="${t(i.tarif)}" loading="lazy" decoding="async">${a?`<p>${t(a)}</p>`:''}</a>`};
const sira=(l,s='')=>`<div class="sira ${s}">${l.map(resim).join('')}</div>`;
const hatlar=L=>L.map(l=>`<div class="hat${l.length===3?' uc':''}">${l.map(resim).join('')}</div>`).join('');
const buyur=(id,oran,tarif)=>`<button style="--o:${oran}" data-b="${id}"><img src="${kucuk(id)}" alt="${t(tarif)}" loading="lazy" decoding="async"></button>`;
const pAd=id=>id==='proje'?DOS.proje.baslik:IS[id].ad;
const pTur=id=>{if(id==='proje')return t(DOS.proje.aciklama);const i=IS[id];return[i.tur,i.not].filter(Boolean).map(t).join(', ')};
const proje=([id,a])=>{const d=id==='sirket';return`<a href="#is-${id}"><div class="kutu${d?' dolu':''}" style="--a:${a}">${id==='karakter'?kare(KARELER[1]):`<img src="${kucuk(d?'sirket-2':id==='proje'?'proje-01':id)}" alt="${t(id==='proje'?DOS.proje.isler[0].tarif:IS[id].tarif)}" loading="lazy" decoding="async">`}</div><h3>${t(pAd(id))}</h3><p class="soluk">${pTur(id)}</p></a>`};
const satir=l=>{const bos=l.every(x=>!x[1]);return`<ul class="satir${bos?' yilsiz':''}">${l.map(([h,...x])=>{const g=x.map((y,n)=>n===1?`<b>${t(y)}</b>`:bos&&!n?'':`<span>${t(y)}</span>`).join('');return`<li>${h?`<a href="${h}">${g}</a>`:`<div>${g}</div>`}</li>`}).join('')}</ul>`};
const suzgec=(l,sec)=>`<div class="suz" role="group" aria-label="${t('Süz')}">${['Tümü',...l.map(g=>g[0])].map(x=>`<button data-suz="${kac(x)}" aria-pressed="${x===sec}">${t(x)}</button>`).join('')}</div>`;
let suz={};
const galeri=(k,l,tum)=>{const s=suz[k]||'Tümü',g=l.find(x=>x[0]===s);return suzgec(l,s)+(s==='Sipariş'?`<p class="not">${t('Portre, manzara ya da aklınızdaki başka bir resim için mail atabilirsiniz.')}</p>`:'')+`<div class="girdi">${sira(g?g[1]:tum,s==='Eskiz'?'kucuk acik':s==='Çizgi'?'acik':'')}</div>`};
const karma=l=>{const r=[],n=Math.max(...l.map(g=>g.length));for(let i=0;i<n;i++)for(const g of l)if(g[i])r.push(g[i]);return r};
const TUM={cizim:karma(CIZIMLER.filter(g=>g[0]!=='Eskiz').map(g=>g[1])),resim:karma(RESIMLER.map(g=>g[1]))};

/* sayfalar */
const S={
ana:()=>['',`<section class="vitrin v-ac"><div class="v-yazi"><h1>Deniz Ada İncesağır</h1><p>${t('Ressam, illüstratör ve tasarımcı. İstanbul.')}</p><div class="v-alt"><button data-v="-1" aria-label="${t('Önceki')}">${ok(-1)}</button><button data-v="1" aria-label="${t('Sonraki')}">${ok(1)}</button><a class="bag" id="v-ad"></a></div></div><div class="v-resim">${VITRIN.map(([id],n)=>{const d=id.startsWith('proje-');return`<a href="#is-${d?'proje':id}" tabindex="-1"><img ${n?'data-src':'src'}="${buyukAdres(id)}" alt="${t(d?DOS.proje.isler.find(x=>x.id===id).tarif:IS[id].tarif)}"></a>`}).join('')}</div></section>
<section class="bol ozet"><p>${t(HAKKIMDA.join(' '))}</p><div><h3>${t('Birlikte çalıştıklarım')}</h3><ul>${YERLER.map(y=>`<li>${kac(y)}</li>`).join('')}</ul></div></section>
<section class="bol"><div class="bas"><h2>${t('İşler')}</h2><a class="bag" href="#isler">${t('Hepsini gör')}</a></div><div class="projeler">${PROJELER.slice(0,6).map(proje).join('')}</div></section>
<section class="bol"><div class="bas"><h2>${t('İllüstrasyon')}</h2><a class="bag" href="#illustrasyon">${t('Hepsini gör')}</a></div>${hatlar(SECKI_CIZIM)}</section>
<section class="bol"><div class="bas"><h2>${t('Resim')}</h2><a class="bag" href="#resim">${t('Hepsini gör')}</a></div>${hatlar(SECKI_RESIM)}</section>`],
isler:()=>['İşler',`<div class="giris"><h1>${t('İşler')}</h1><p class="soluk">${t('Kitap kapakları, film afişleri, karakter tasarımı ve film için maske, makyaj.')}</p></div><section class="bol"><div class="projeler">${PROJELER.map(proje).join('')}</div></section><section class="bol">${satir([['#is-anomaly','',IS.anomaly.ad,'Phew Phew Games, 2D pixel oyun asset tasarımı']])}</section>`],
illustrasyon:()=>['İllüstrasyon',`<div class="giris"><h1>${t('İllüstrasyon')}</h1><p class="soluk">${t('Dijital çizimler: karakterler, mekânlar, çizgi roman, piksel.')}</p></div><section class="bol" data-gal="cizim">${galeri('cizim',CIZIMLER,TUM.cizim)}</section>`],
resim:()=>['Resim',`<div class="giris"><h1>${t('Resim')}</h1><p class="soluk">${t('Yağlı boya, akrilik, ahşap ve linol baskı. Portre siparişi alıyorum.')}</p></div><section class="bol" data-gal="resim">${galeri('resim',RESIMLER,TUM.resim)}</section>`],
hakkinda:()=>['Hakkında',`<div class="giris"><h1>${t('Hakkında')}</h1></div><section class="bol hak"><div>${HAKKIMDA.map(p=>`<p>${t(p)}</p>`).join('')}</div><img src="img/ben-gece.jpg" alt="${t(FOTOLAR[0].tarif)}"></section>
<section class="bol iki"><div><h2>${t('Neler yapıyorum')}</h2><ul class="satir">${ALANLAR.map(a=>`<li><div>${t(a)}</div></li>`).join('')}</ul></div><div><h2>${t('Yazılar')}</h2>${`<ul class="satir">${[['#yazi-taktuk','Tak-tuk','Hikâye'],['#siirler','Şiirler','']].map(y=>`<li><a href="${y[0]}"><b>${t(y[1])}</b></a></li>`).join('')}</ul>`}</div></section>
<section class="bol"><div class="bas"><h2>${t('Seçili işler')}</h2></div>${satir(['kitap','sirket','cingeneler','mamut','sanki','koltuk','anomaly'].map(id=>{const i=IS[id];return['#is-'+id,i.yil,i.ad,[i.tur,i.not].filter(Boolean).join(', ')]}))}</section>
<section class="bol"><div class="bas"><h2>${t('Sergiler')}</h2></div>${satir(SERGILER.map(s=>[s.isler[0]?'#is-'+s.isler[0]:'',s.yil,s.ad,s.yer]))}</section>`],
siirler:()=>['Şiirler',`<div class="giris"><h1>${t('Şiirler')}</h1></div><section class="bol">${satir(YAZILAR.filter(y=>y.tur==='Şiir').map(y=>['#yazi-'+y.id,'',y.baslik,(dil==='en'?y.ingilizce:y.metin).split('\n')[1]]))}</section>`],
};
const baslik=(a,b,ek='')=>`<div class="p-bas"><h1>${a}</h1><div>${b}${ek}</div></div>`;
const bolum=(h,l)=>`<section class="bol"><div class="bas"><h2>${t(h)}</h2></div><div class="sira">${l}</div></section>`;
const gec=(l,id,ust)=>{const n=l.indexOf(id),o=l[(n-1+l.length)%l.length],s=l[(n+1)%l.length];return`<nav class="gecis" aria-label="${t('Diğer işler')}"><a class="bag" data-yon="-1" href="#is-${o}">${t('Önceki')}</a><a class="bag" href="#${ust[0]}">${t(ust[1])}</a><a class="bag" data-yon="1" href="#is-${s}">${t('Sonraki')}</a></nav>`};
const projeSayfa=id=>{
 const a=`--a:${ALAN[id]||'#e9e9e6'}`,pl=PROJELER.map(p=>p[0]),G=gec(pl.includes(id)?pl:[...pl,id],id,['isler','İşler']);
 if(id==='proje'){const d=DOS.proje;return[d.baslik,baslik(t(d.baslik),`<p>${t(d.aciklama)}</p>`)+`<section class="bol" style="padding-top:0"><div class="sira">${d.isler.map(x=>buyur(x.id,x.oran,x.tarif)).join('')}</div></section>`+G]}
 const i=IS[id],b=`<p>${[i.tur,i.not].filter(Boolean).map(t).join('<br>')}</p>`+[i.ekip,i.soz,i.teknik,i.yil].filter(Boolean).map(x=>`<p class="soluk">${t(x)}</p>`).join(''),link=i.link?`<a class="dugme" href="${i.link}" target="_blank" rel="noopener">${t(i.linkAd)}</a>`:'';
 let g='';
 if(id==='karakter')g=`<div class="hareket">${KARELER.map(k=>`<figure><div>${kare(k)}</div><p>${t(k[1])}, ${k[2]} ${t('kare')}</p></figure>`).join('')}</div><section class="bol"><div class="bas"><h2>${t('Bütün kareler')}</h2></div><div class="serit" tabindex="0">${KARELER.map(k=>`<img src="ap/${k[0]}.png" alt="${t(k[1])}">`).join('')}</div></section>`;
 else if(i.sahneler){const[x,...y]=i.sahneler;g=`<div class="p-ilk dolu" style="${a}"><button data-b="${x[0]}"><img src="${buyukAdres(x[0])}" alt="${t(x[1])}"></button></div><section class="bol" style="padding-top:clamp(8px,1.1vw,18px)"><div class="hat uc">${y.map(z=>buyur(z[0],1.386,z[1])).join('')}</div></section>${bolum('Maske ve makyaj',buyur('ben-maske',.864,FOTOLAR[1].tarif))}${bolum('Renk denemeleri',DOS.renk.isler.map(z=>buyur(z.id,z.oran,z.tarif)).join(''))}`}
 else if(id!=='anomaly')g=`<div class="p-ilk" style="${a}"><button data-b="${id}"><img src="${buyukAdres(id)}" alt="${t(i.tarif)}"></button></div>`;
 if(id==='sanki')g+=bolum('Eskizler',i.eskizler.map((z,n)=>buyur(z[0],n?.685:.749,z[1])).join(''))+bolum('Storyboard',DOS.storyboard.isler.map(z=>buyur(z.id,z.oran,z.tarif)).join(''));
 return[i.ad,baslik(t(i.ad),b,link)+g+G]};
const isSayfa=id=>{
 if(id==='proje'||IS[id]?.bolum==='proje')return projeSayfa(id);
 const i=IS[id];if(!i)return null;const l=DIZI.find(x=>x.includes(id)),c1=CIZIMLER.some(g=>g[1]===l),y=i.yazi&&YAZILAR.find(z=>z.id===i.yazi);
 return[i.ad,`<section class="is"><figure><button data-b="${id}"><img src="${buyukAdres(id)}" alt="${t(i.tarif)}" width="${Math.round(i.oran*1000)}" height="1000"></button></figure><div><h1>${t(i.ad)}</h1><dl class="soluk">${[i.teknik,i.olcu,i.yil].filter(Boolean).map(x=>`<dd>${t(x)}</dd>`).join('')}</dl>${i.soz?`<p class="soz">${t(i.soz)}</p>`:''}${y?`<p class="soz"><a class="bag" href="#yazi-${y.id}">${t('Aynı adlı şiir')}</a></p>`:''}</div></section>${i.detay?`<section class="bol" style="padding-top:clamp(20px,3vw,40px)"><div class="sira kucuk">${i.detay.map(d=>buyur(d,1,c(i.tarif)+', '+c('detay')).replace('--o:1','--o:'+(DETAY[d]||1))).join('')}</div></section>`:''}`+gec(l,id,c1?['illustrasyon','İllüstrasyon']:['resim','Resim'])]};
const DETAY={'lavabo-detay':.747,'kirmizi-detay':1.296,'kirmizi-detay2':1.333,'araba-detay':.733,'uzanan-detay':.794,'zeytin-detay':1.333,'polis-detay':1.406};
const yaziSayfa=id=>{const y=YAZILAR.find(z=>z.id===id);if(!y)return null;const r=y.sayfalar||(y.el?[y.el]:[]);
 return[y.baslik,`<div class="p-bas"><h1>${t(y.baslik)}</h1><p class="soluk">${t(y.tur)}</p></div><section class="metin"><pre>${kac(dil==='en'&&y.ingilizce||y.metin)}</pre>${r.length?`<div>${r.map(s=>s.includes('.')?`<img src="img/${s}" alt="${t('El yazısı')}">`:`<button data-b="${s}"><img src="${buyukAdres(s)}" alt="${kac(y.baslik)}"></button>`).join('')}</div>`:''}</section><nav class="gecis"><a class="bag" href="#${y.tur==='Şiir'?'siirler':'hakkinda'}">${t(y.tur==='Şiir'?'Şiirler':'Hakkında')}</a></nav>`]};

/* eski adresler yeni yerlerine gider */
const ESKI={resimler:'resim',geleneksel:'resim',baski:'resim',siparis:'resim',defter:'illustrasyon',dijital:'illustrasyon',tasarimlar:'isler',sergiler:'hakkinda',yazilar:'hakkinda','dosya-proje':'is-proje','dosya-renk':'is-sirket','dosya-storyboard':'is-sanki'};
const SUZ={baski:['resim','Baskı'],siparis:['resim','Sipariş'],defter:['cizim','Eskiz']};
const yol=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}if(SUZ[h])suz[SUZ[h][0]]=SUZ[h][1];return ESKI[h]||h||'ana'};
const MENU=[['isler','İşler'],['illustrasyon','İllüstrasyon'],['resim','Resim'],['hakkinda','Hakkında']];
const cerceve=()=>{kok.lang=dil;
 $('ust').innerHTML=`<a href="#ana">Deniz Ada İncesağır</a><nav aria-label="${t('Menü')}">${MENU.map(([h,a])=>`<a href="#${h}">${t(a)}</a>`).join('')}</nav><button id="dil" lang="${dil==='en'?'tr':'en'}" aria-label="${dil==='en'?'Türkçe':'English'}">${dil==='en'?'TR':'EN'}</button>`;
 $('alt').innerHTML=`<h2>${t('Birlikte çalışalım.')}</h2><p>${t('Kitap kapağı, afiş, illüstrasyon, oyun çizimi ya da portre. Aklınızdakini yazın, konuşalım.')}</p><div class="ilet"><a class="dugme" href="mailto:${MAIL}">${MAIL}</a><button class="bag" id="kop">${t('Adresi kopyala')}</button><a class="bag" href="https://www.instagram.com/${INSTA}/" target="_blank" rel="noopener">Instagram</a></div><div class="son"><span>${t('© Deniz Ada İncesağır, izinsiz kullanılamaz')}</span><span>${t('İstanbul')}</span></div>`;
 $('kapa').textContent=c('Kapat');document.querySelector('.atla').textContent=c('İçeriğe geç')};

/* vitrin */
let vt=0,vs=0;const acikMi=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>150};
const vYaz=n=>{const v=m.querySelector('.vitrin');if(!v)return;vs=(n+VITRIN.length)%VITRIN.length;const[id,a]=VITRIN[vs],L=[...v.querySelectorAll('.v-resim a')];
 for(const k of[vs,(vs+1)%L.length]){const r=L[k].firstElementChild;if(r.dataset.src){r.src=r.dataset.src;delete r.dataset.src}}
 L.forEach((x,k)=>x.classList.toggle('on',k===vs));kok.style.setProperty('--alan',a);const o=acikMi(a);v.classList.toggle('koyu',o);document.body.classList.toggle('koyu',o);
 const p=id.startsWith('proje-'),e=$('v-ad');e.textContent=c(p?DOS.proje.baslik:IS[id].ad);e.href='#is-'+(p?'proje':id)};
const vBasla=()=>{clearInterval(vt);if(!sakin&&m.querySelector('.vitrin'))vt=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight*.6&&!m.querySelector('.vitrin :focus-visible'))vYaz(vs+1)},5200)};
const ustRenk=()=>{const v=m.querySelector('.vitrin');document.body.classList.toggle('vit',!!v&&v.getBoundingClientRect().bottom>40)};
addEventListener('scroll',ustRenk,{passive:true});addEventListener('resize',ustRenk);

/* gezinme */
let simdi='',tik=null;const yer={};
const ciz=()=>{const y=yol(),s=S[y]?S[y]():y.startsWith('is-')?isSayfa(y.slice(3)):y.startsWith('yazi-')?yaziSayfa(y.slice(5)):null;const[a,h]=s||S.ana();
 m.innerHTML=h;document.title=a?c(a)+' – Deniz Ada İncesağır':'Deniz Ada İncesağır';simdi=location.hash;
 const id=y.slice(3),k=y.startsWith('is-')?(id==='proje'||IS[id]?.bolum==='proje'?'isler':CIZIMLER.some(g=>g[1].includes(id))?'illustrasyon':'resim'):y.startsWith('yazi-')||y==='siirler'?'hakkinda':y;
 document.querySelectorAll('#ust nav a').forEach(e=>e.hash==='#'+k?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));
 vYaz(0);vBasla();ustRenk()};
const git=()=>{if(location.hash==='#m'){m.focus();return}
 const geldigi=tik,eski=simdi;tik=null;
 const yap=()=>{ciz();scrollTo({top:geldigi?0:yer[location.hash]||0,behavior:'instant'});ustRenk();if(geldigi)m.focus({preventScroll:true})};
 const kaynak=geldigi?.querySelector?.('img');
 if(!document.startViewTransition||sakin||document.hidden){yap();return}
 if(kaynak)kaynak.style.viewTransitionName='is';
 const g=document.startViewTransition(async()=>{yap();const r=m.querySelector('.is figure img,.p-ilk img');
  if(kaynak&&r){r.style.viewTransitionName='is';await Promise.race([r.decode().catch(()=>{}),new Promise(z=>setTimeout(z,450))])}
  else if(!geldigi){const e=[...m.querySelectorAll('a[href="'+CSS.escape(eski).replace(/\\/g,'')+'"] img')][0];if(e&&eski.startsWith('#is-'))e.decode().catch(()=>{})}});
 g.ready.catch(()=>{});g.finished.finally(()=>{const r=m.querySelector('.is figure img,.p-ilk img');if(r)r.style.viewTransitionName=''})};
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('hashchange',git);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');
 if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){if(a.hash==='#m')return;yer[simdi]=scrollY;tik=a;if(a.hash===location.hash||a.hash==='#ana'&&!location.hash){tik=null;scrollTo({top:0,behavior:sakin?'instant':'smooth'})}return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.b){const r=$('buyut').querySelector('img');r.src=buyukAdres(b.dataset.b);r.alt=b.querySelector('img').alt;$('buyut').showModal()}
 else if(b.dataset.v){vYaz(vs+ +b.dataset.v);vBasla()}
 else if(b.dataset.suz){const g=b.closest('[data-gal]'),k=g.dataset.gal;suz[k]=b.dataset.suz;g.innerHTML=k==='cizim'?galeri(k,CIZIMLER,TUM.cizim):galeri(k,RESIMLER,TUM.resim);g.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
 else if(b.id==='dil'){dil=dil==='en'?'tr':'en';try{localStorage.setItem('ada-dil',dil)}catch{}const y=scrollY;cerceve();ciz();scrollTo({top:y,behavior:'instant'});$('dil').focus({preventScroll:true})}
 else if(b.id==='kop'){(navigator.clipboard?.writeText(MAIL)||Promise.reject()).then(()=>b.textContent=c('Kopyalandı'),()=>b.textContent=MAIL)}});
addEventListener('scroll',()=>{yer[simdi]=scrollY},{passive:true});
$('buyut').onclick=()=>$('buyut').close();
addEventListener('keydown',e=>{if($('buyut').open||e.altKey||e.metaKey||e.ctrlKey)return;const y=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!y)return;const a=m.querySelector(`[data-yon="${y}"]`);if(a)a.click();else if(m.querySelector('.vitrin')&&scrollY<innerHeight*.6){vYaz(vs+y);vBasla()}});
cerceve();ciz();
}
