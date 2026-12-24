{
const $=i=>document.getElementById(i), V=c=>`var(--${c})`;
let mon=new Date().getMonth()+1, L=0, cart={}, reg='KG-Y', mine=[];
const t=a=>a[L], stat=[...document.querySelectorAll('[data-ru]')];
stat.forEach(e=>e.dataset.ky=e.innerHTML);
const W={del:['Жеткирүү облусу','Область доставки'],nm:['Атыңыз','Ваше имя'],ph:['Телефон','Телефон'],go:['Буюртманы даярдоо','Подготовить заказ'],emp:['Себет бош. Ишкомдон көчөт тандаңыз.','Корзина пуста. Выберите саженец на лозе.'],cart:['Себет','Корзина'],sum:['Болжолдуу сумма','Примерная сумма'],som:['сом','сом'],ask:['баасы суралат','цена по запросу'],buy:['Алам','Беру'],done:['Билдирүү даяр','Сообщение готово'],note:['Намуна: бул билдирүү эч кимге жөнөтүлгөн жок. Чыныгы сайтта ар бири өз ээсинин WhatsApp’ына түшөт.','Образец: сообщение никому не отправлено. На настоящем сайте каждое придёт своему хозяину в WhatsApp.'],dn:['Жеткирүү баасын курьер кызматы айтат.','Стоимость доставки назовёт курьерская служба.'],
 g:['Фазенданын бакчасына','В сад Фазенды'],a:['Абдукадырга','Абдукадыру'],k:['Абдурауфка, 0555 808 595','Абдурауфу, 0555 808 595'],f:['Гүл дүкөнүнө, 0708 574 411','В магазин цветов, 0708 574 411'],b:['Бишкектеги питомникке, 0705 309 609','В питомник в Бишкеке, 0705 309 609'],l:['Люффа бөлүмүнө, 0551 554 606','В отдел люффы, 0551 554 606'],me:['Сиздин жооп, намуна','Ваш ответ, образец'],none:['Бул облустан азырынча жооп жок. Биринчи болуп жазыңыз.','Из этой области ответов пока нет. Напишите первым.']};
const som=n=>n.toLocaleString('ru-RU')+' '+t(W.som);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const col={y:'ink',m:'clay',q:'red'};

function vine(){ $('vine').innerHTML=SORT.map(s=>`<li data-k="${s.k}" style="background:${V(s.c)}"><canvas width="460" height="598" data-s="${s.k}" role="button" tabindex="0" aria-label="${s.n}"></canvas><img src="img/${s.k}_cane.webp" alt="" draggable="false"><div class="tag"><b>${s.n}</b><span>${pr(s)}</span><button class="${cart[s.k]?'on':''}" data-add="${s.k}" aria-label="${s.n}: ${t(W.buy)}">${cart[s.k]||'+'}</button></div></li>`).join('') }
function map(){
 $('map').setAttribute('viewBox',`-6 -30 1012 ${KG.h+40}`);
 const all=[...ANS,...mine];
 $('map').innerHTML=KG.r.map(r=>`<path class="o${r.k===reg?' on':''}" d="${r.d}" data-r="${r.k}" tabindex="0" role="button" aria-label="${t(RG[r.k])}"/>`).join('')+`<path class="lk" d="${KG.l}"/>`+all.map(a=>`<g class="d" data-r="${a.r}">${a.r===reg?`<circle class="rp" cx="${a.x}" cy="${a.y}" r="10"/>`:''}<circle cx="${a.x}" cy="${a.y}" r="10" style="fill:${V(col[a.s])}"/>${a.t?`<text class="${a.sm?'sm':''}" x="${a.x+a.lp[0]}" y="${a.y+a.lp[1]}" text-anchor="${a.lp[2]}">${t(a.t)}</text>`:''}</g>`).join('');
 $('rn').textContent=t(RG[reg]);
 const q=all.filter(a=>a.r===reg);
 $('rl').innerHTML=q.length?q.map(a=>a.a.map(x=>`<li><b>${a.t?t(a.t)+': ':''}${L&&x[0]==='Сорту жазылган эмес'?'сорт не указан':a.t&&x[0]==='Сорту жазылган эмес'?'сорту жазылган эмес':x[0]==='Согдиана жана Ризамат-Ата'&&L?'Согдиана и Ризамат-Ата':x[0]==='Бардык сорттор'&&L?'все сорта':x[0]}</b><br>${x[1+L]}</li>`).join('')).join(''):`<li>${t(W.none)}</li>`;
}
function cal(){
 const M=[['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек']][0], now=mon;
 $('ms').innerHTML=M.map((m,i)=>`<span class="${i+1===now?'now':''}"><button data-m="${i+1}" aria-pressed="${i+1===now}">${m}</button></span>`).join('');
 document.querySelector('.cal').style.setProperty('--m',now); const FM=[['Январда','Февралда','Мартта','Апрелде','Майда','Июнда','Июлда','Августта','Сентябрда','Октябрда','Ноябрда','Декабрда'],['В январе','В феврале','В марте','В апреле','В мае','В июне','В июле','В августе','В сентябре','В октябре','В ноябре','В декабре']][L][now-1];
 $('nowt').innerHTML=`${FM}: <b>${CAL.filter(r=>r.w.some(w=>now>=w[0]&&now<=w[1])).map(r=>t(r.n).toLowerCase()).join(', ')||(L?'сад отдыхает':'бакча эс алат')}</b>.`;
 $('rw').innerHTML=CAL.map(r=>`<div class="rw${r.w.some(w=>now>=w[0]&&now<=w[1])?'':' no'}"><b>${t(r.n)}</b><div class="br">${r.w.map(w=>`<i style="grid-row:1;grid-column:${w[0]}/${w[1]+1};background:${V(r.c)}"></i>`).join('')}</div><p>${t(r.p)}</p></div>`).join('');
}
function luf(){ $('li').innerHTML=LUF.map(l=>`<li><div><b>${t(l.n)}</b>${t(l.d)}</div><button class="b" data-add="${l.k}">${cart[l.k]?t(W.cart)+': '+cart[l.k]:t(W.buy)}</button></li>`).join('') }
function draw(){
 document.documentElement.lang=L?'ru':'ky'; $('ky').setAttribute('aria-pressed',!L); $('ru').setAttribute('aria-pressed',!!L);
 stat.forEach(e=>e.innerHTML=L?e.dataset.ru:e.dataset.ky);
 const x=$('vine').scrollLeft; vine(); $('vine').scrollLeft=x; map(); cal(); luf(); shelf(); chips(); count(); window.__pt?.();
 $('as').innerHTML=SORT.map(s=>`<option>${s.n}</option>`).join('');
}
function count(){ $('cc').textContent=Object.values(cart).reduce((a,b)=>a+b,0) }
function add(k,d=1){ cart[k]=(cart[k]||0)+d; if(cart[k]<1)delete cart[k]; document.querySelectorAll('.tag [data-add]').forEach(b=>{const q=cart[b.dataset.add];b.className=q?'on':'';b.textContent=q||'+'}); luf(); chips(); count() }
const S=k=>SORT.find(s=>s.k===k), ALL={};
SORT.forEach(s=>ALL[s.k]={...s,n:[s.n,s.n],to:'k'}); LUF.forEach(s=>ALL[s.k]={...s,to:'l'}); GUL.forEach(s=>ALL[s.k]={...s,f:1,to:'f'}); ASK.concat(KER,BAK).forEach(s=>ALL[s.k]={...s,to:'f'}); ALL.blueb={k:'blueb',p:2000,f:1,n:['Голубика, Бишкек','Голубика, Бишкек'],to:'b'};
BAK[0].v.forEach((v,i)=>ALL['hyd'+i]={k:'hyd'+i,p:500,f:1,n:['Гортензия «'+v+'»','Гортензия «'+v+'»'],to:'f'});
const pr=s=>s.p==null?t(W.ask):s.f?(L?'от '+som(s.p):s.p.toLocaleString('ru-RU')+' сомдон'):som(s.p);
let bud=4000, bk='hyd', city='blue';
function shelf(){ const v=+$('br').value; if(!$('sh').children.length||$('sh').dataset.l!=L){$('sh').dataset.l=L;$('sh').innerHTML=GUL.map((g,i)=>`<li data-g="${g.k}" class="${g.p<=v?'':'no'}" style="--dl:${i%5*35}ms"><div class="po"><img src="img/g/${g.k}.webp" width="660" height="840" alt="${t(g.n)}" loading="lazy" draggable="false" data-add="${g.k}"></div><div class="tx"><div><b>${t(g.n)}</b><span>${L?'от '+som(g.p):g.p.toLocaleString('ru-RU')+' сомдон'}</span><i>${t(g.x)}</i></div><button class="pl" data-add="${g.k}" aria-label="${t(g.n)}: ${t(W.buy)}">+</button></div></li>`).join('')}
 [...$('sh').children].forEach((l,i)=>{const no=GUL[i].p>v;l.classList.toggle('no',no);l.querySelector('.pl').disabled=no}); const n=GUL.filter(g=>g.p<=v).length; $('bv').textContent=som(v); $('bn').textContent=n?(L?`На полке ${n} из ${GUL.length}.`:`Текчеде ${GUL.length} гүлдүн ${n} калды.`):(L?'На эту сумму есть грунт и семена люффы.':'Бул суммага топурак менен люффанын уругу жетет.') }
function yard(){ const b=BAK.find(x=>x.k===bk), it=b.c?ALL[city]:b; if($('g2').dataset.l!=L){$('g2').dataset.l=L;$('g2').innerHTML=BAK.map(x=>`<button data-b="${x.k}" aria-pressed="${x.k===bk}" aria-label="${t(x.n)}"><img src="img/g/${x.k}.webp" width="660" height="840" alt="" loading="lazy" draggable="false"></button>`).join('')} [...$('g2').children].forEach(e=>e.setAttribute('aria-pressed',e.dataset.b===bk));
 $('bi').innerHTML=`<h3>${t(b.n)}</h3><div class="pr">${pr(it)}</div><p>${t(b.x)}</p>`+(b.v?`<div class="cp">${b.v.map((v,i)=>`<button class="${cart['hyd'+i]?'on':''}" data-add="hyd${i}">${v}${cart['hyd'+i]?' '+cart['hyd'+i]:''}</button>`).join('')}</div>`:`${b.c?`<div class="cp">${[['blue','Манас'],['blueb','Бишкек']].map(c=>`<button class="${city===c[0]?'on':''}" data-c="${c[0]}">${c[1]}</button>`).join('')}</div>`:'<div style="height:16px"></div>'}<button class="b" data-add="${it.k}">${cart[it.k]?t(W.cart)+': '+cart[it.k]:t(W.buy)}</button>`) }
function chips(){ [['cp1',ASK],['cp2',KER]].forEach(([i,A])=>$(i).innerHTML=A.map(a=>`<button class="${cart[a.k]?'on':''}" data-add="${a.k}">${t(a.n)}${a.p?', '+som(a.p):''}${cart[a.k]?' × '+cart[a.k]:''}</button>`).join('')); document.querySelectorAll('.pl').forEach(b=>{const q=cart[b.dataset.add];b.classList.toggle('on',!!q);b.textContent=q||'+'}); yard() }

function basket(){
 $('ot').textContent=t(W.cart); const ks=Object.keys(cart), tot=ks.reduce((a,k)=>a+(ALL[k].p||0)*cart[k],0);
 $('ob').innerHTML=!ks.length?`<p>${t(W.emp)}</p>`:ks.map(k=>`<div class="ln"><div><b>${t(ALL[k].n)}</b>${pr(ALL[k])}</div><div class="q"><button data-q="${k}" data-d="-1" aria-label="−">−</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="+">+</button></div></div>`).join('')+(tot?`<div class="sum"><span>${t(W.sum)}</span><span>${som(tot)}</span></div>`:'')+`<p class="n" style="margin:8px 0 16px">${t(W.dn)}</p><form id="of" style="display:grid;gap:14px"><div><label for="or">${t(W.del)}</label><select id="or">${Object.values(RG).map(r=>`<option>${t(r)}</option>`).join('')}</select></div><div class="two"><div><label for="on">${t(W.nm)}</label><input id="on" required autocomplete="given-name"></div><div><label for="op">${t(W.ph)}</label><input id="op" type="tel" required pattern="[0-9 +]{9,}" placeholder="0555 000 000"></div></div><button class="b">${t(W.go)}</button></form>`;
 if(!$('od').open)$('od').showModal();
}
function sent(list){ $('ot').textContent=t(W.done); $('ob').innerHTML=`<div style="display:grid;gap:12px">${list.map(([to,m])=>`<div class="to"><b>${t(W[to])}</b>\n${esc(m)}</div>`).join('')}<p class="n">${t(W.note)}</p></div>`; if(!$('od').open)$('od').showModal() }

document.addEventListener('click',e=>{
 if(drag>6)return; const c=e.target.closest('[data-s],[data-m],[data-add],[data-q],[data-r],[data-a],[data-b],[data-c],[data-x]'); if(!c)return;
 if(c.dataset.s)show(c.dataset.s);
 else if(c.dataset.b){bk=c.dataset.b;yard();if(innerWidth<821)$('g2').scrollTo({left:c.offsetLeft-(innerWidth-c.offsetWidth)/2,behavior:'smooth'})}
 else if(c.dataset.c){city=c.dataset.c;yard()}
 else if(c.dataset.m){mon=+c.dataset.m;cal()}
 else if(c.dataset.add){fly(c);add(c.dataset.add)}
 else if(c.dataset.q){add(c.dataset.q,+c.dataset.d);basket()}
 else if(c.dataset.r){reg=c.dataset.r;map()}
 else if(c.dataset.a){const r=KG.r.find(r=>r.k===reg),n=mine.length;mine.push({r:reg,x:r.c[0]+Math.cos(n*2.4)*18,y:r.c[1]+30+Math.sin(n*2.4)*12,s:c.dataset.a,a:[[$('as').value+', '+t(W.me).toLowerCase(),...(c.dataset.a==='y'?['Бышты.','Созрел.']:['Чала бышты.','Не дозрел.'])]]});map()}
 else c.closest('dialog').close();
});
$('map').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset.r){e.preventDefault();reg=e.target.dataset.r;map()}});
$('br').addEventListener('input',shelf);
{let q;$('g2').addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(()=>{if(innerWidth>820)return;const g=$('g2'),m=g.scrollLeft+innerWidth/2,e=[...g.children].reduce((a,b)=>Math.abs(b.offsetLeft+b.offsetWidth/2-m)<Math.abs(a.offsetLeft+a.offsetWidth/2-m)?b:a);if(e.dataset.b!==bk){bk=e.dataset.b;yard()}},90)},{passive:true})}
$('ky').onclick=()=>{L=0;draw()}; $('ru').onclick=()=>{L=1;draw()}; $('cartb').onclick=basket;
const st=()=>$('vine').firstElementChild.offsetWidth, ar=()=>{const v=$('vine');$('vp').disabled=v.scrollLeft<8;$('vx').disabled=v.scrollLeft>v.scrollWidth-v.clientWidth-8};
$('vp').onclick=()=>$('vine').scrollBy({left:-st(),behavior:'smooth'}); $('vx').onclick=()=>$('vine').scrollBy({left:st(),behavior:'smooth'}); $('vine').addEventListener('scroll',ar,{passive:true});
document.addEventListener('submit',e=>{ e.preventDefault(); const f=e.target.id;
 if(f==='of'){ const ks=Object.keys(cart), who=`${$('on').value}, ${$('op').value}, ${$('or').value}`, G={}; ks.forEach(k=>(G[ALL[k].to]=G[ALL[k].to]||[]).push(`${t(ALL[k].n)}: ${cart[k]}`)); sent(Object.entries(G).map(([to,l])=>[to,l.join(', ')+'\n'+who])); cart={}; draw() }
 if(f==='kf'){ const y=document.querySelector('[name=t]:checked'); sent([['g',`${document.querySelector(`[for=${y.id}]`).textContent}, ${$('kc').value} ${L?'чел.':'киши'}\n${$('kd').value.split('-').reverse().join('.')}`]]) }
 if(f==='pf'){ const R=[['Номери','Номер',$('pn').value||'2027-0418'],['Бакчасы','Сад','Манас'],['Сатылган','Продан','10.03.2027'],['Биринчи түшүм','Первый урожай',L?'через 3–4 года':'3–4 жылдан кийин'],['Кепилдик','Гарантия',L?'условия задаёт садовод':'шартын багбан коёт']];
  $('pb').innerHTML=`<div class="ph"><h3>Аватар</h3><img src="img/avatar.webp" alt=""></div><dl>${R.map(r=>`<div><dt>${r[L]}</dt><dd>${esc(r[2])}</dd></div>`).join('')}</dl><div class="dg" style="padding-top:8px"><button class="b" data-x>${L?'Закрыть':'Жабуу'}</button><p class="n">${L?'Данные выдуманы для образца.':'Маалымат намуна үчүн ойдон жазылды.'}</p></div>`; $('pd').showModal() }
});
$('rek').onclick=()=>sent([['a',L?'Хотим предложить рекламу. Компания, товар, срок и бюджет.':'Реклама сунуштайбыз. Компания, товар, мөөнөт жана бюджет.']]);
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
// ---- кыймыл
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, small=innerWidth<821, TN={}, NF=24, st1=small?2:1;
const scr=u=>new Promise(r=>{const e=document.createElement('script');e.src=u;e.onload=e.onerror=r;document.head.append(e)});
function turn(k){ if(TN[k])return TN[k]; const A=TN[k]=[]; (async()=>{for(const p of small?['a']:['a','b']){await scr(`kadr/${k}_${p}.js`);const F=(window.KADR||{})[k]||{};for(const i in F)if(!A[i]){const m=new Image();m.onload=()=>m.ok=1;m.src='data:image/webp;base64,'+F[i];A[i]=m;F[i]=''}}})(); return A }
let gl3=window.UZUM&&UZUM.init();
const dpr=devicePixelRatio||1, UZ={}, ST={}; let ql=1,slow=0,dn=0; const bad={n:0}, size=(c,z)=>{const w=Math.round(460*z*ql),h=Math.round(598*z*ql);if(c.width!==w){c.width=w;c.height=h}};
function put(c,k,a){ if(gl3){ if(!UZ[k]){UZ[k]=1;scr(`kadr/uz_${k}.js`)} const id=k+c.width; if(c.dataset.f===id&&Math.abs(c._a-a)<.012)return; if(UZUM.draw(c,k,a*Math.PI/12)){c.dataset.f=id;c._a=a;dn=1} else if(c.dataset.f!=='s'+id){c.dataset.f='s'+id;const m=ST[k]||(ST[k]=new Image());if(m.complete&&m.naturalWidth)c.getContext('2d').drawImage(m,0,0,c.width,c.height);else{m.addEventListener('load',()=>{if(c.dataset.f==='s'+id)c.getContext('2d').drawImage(m,0,0,c.width,c.height)});if(!m.src)m.src=`img/${k}.webp`}} return }
 const A=turn(k); let i=((Math.round(a/st1)*st1)%NF+NF)%NF; let m=A[i]; if(!m?.ok){m=A.find(q=>q?.ok); if(!m){if(!A.s){A.s=new Image();A.s.src=`img/${k}.webp`} if(!A.s.complete||!A.s.naturalWidth)return; m=A.s} i=-1} const id=k+i; if(c.dataset.f===id&&i>=0)return; c.dataset.f=id; const x=c.getContext('2d'); x.clearRect(0,0,c.width,c.height); x.drawImage(m,0,0,c.width,c.height) }
const P=SORT.map((s,i)=>({k:s.k,a:0,av:0,s:0,sv:0,ph:i*1.3}));
let vx=0,lastX=0,drag=0,down=null,big=null;
const vin=$('vine');
vin.addEventListener('pointerdown',e=>{drag=0;if(e.pointerType==='mouse'&&!e.target.closest('button')){down={x:e.clientX,s:vin.scrollLeft,px:e.clientX,pt:e.timeStamp};fv=0;go++;}});
addEventListener('pointermove',e=>{ if(down){const d=e.clientX-down.x; if(e.timeStamp>down.pt){fv=fv*.6-(e.clientX-down.px)/(e.timeStamp-down.pt)*.4;down.px=e.clientX;down.pt=e.timeStamp} drag=Math.max(drag,Math.abs(d));if(drag>6){vin.classList.add('gr');vin.scrollLeft=down.s-d}} });
let fv=0,go=0;
addEventListener('pointerup',()=>{ if(!down)return; down=null; setTimeout(()=>drag=0,30); const id=++go; if(drag<7||calm){vin.classList.remove('gr');return}
 const s0=vin.scrollLeft, mx=vin.scrollWidth-vin.clientWidth, w=s0+Math.max(-900,Math.min(900,fv*260)), T=[...vin.children].map(l=>Math.min(mx,l.offsetLeft)).reduce((a,b)=>Math.abs(b-w)<Math.abs(a-w)?b:a), t0=performance.now(), D=Math.min(1100,420+Math.abs(T-s0)*.8);
 (function f(n){ if(id!==go)return; const k=Math.min(1,Math.max(0,(n-t0)/D)); vin.scrollLeft=s0+(T-s0)*(1-(1-k)**3); if(k<1)requestAnimationFrame(f); else vin.classList.remove('gr') })(t0) });
vin.addEventListener('pointermove',e=>{ if(down||calm)return; const c=e.target.closest('canvas'); if(c){const p=P.find(p=>p.k===c.dataset.s); p.sv+=Math.max(-14,Math.min(14,e.movementX))*.9; p.av+=e.movementX*.0045} });
vin.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.s)show(e.target.dataset.s)});
let pt=0;
function tick(n){ if(dn){if(n-pt>350&&++bad.n>3)gl3=false; slow=slow*.9+Math.min(200,n-pt)*.1;if(slow>30&&ql>.6){ql*=.8;slow=0}}dn=0; const dt=Math.min(.04,(n-pt)/1000||.016); pt=n; const sl=vin.scrollLeft, d=sl-lastX; lastX=sl; const r=vin.getBoundingClientRect();
 if(r.bottom>0) [...vin.children].forEach((li,i)=>{ const p=P[i], x=li.offsetLeft-sl; if(x>vin.clientWidth+200||x<-li.offsetWidth-200)return; const c=li.firstElementChild; size(c,small?1.15:dpr>1?1.4:1);
  if(!calm){ p.sv+=(-52*p.s-2.1*p.sv)*dt-d*.55; p.sv+=Math.sin(n/1000*.9+p.ph)*2.2*dt; p.s=Math.max(-13,Math.min(13,p.s+p.sv*dt*2.2)); p.av*=.94; p.a+=p.av-d*.013; c.style.transform=`rotate(${p.s.toFixed(2)}deg)` }
  put(c,p.k,p.a) });
 if(big){ if(!big.dn){big.av*=.95; big.a+=big.av+(calm?0:.035)} put($('sc'),big.k,big.a) }
 requestAnimationFrame(tick) }
function show(k){ const s=S(k); big={k,a:0,av:calm?0:.9,dn:null}; $('sv').style.background=V(s.c); $('sg').src=`img/${k}_cane.webp`; $('sn').textContent=s.n; $('sp').textContent=pr(s); $('sm').textContent=L?'Поверните гроздь пальцем.':'Сабакты манжаңыз менен айлантыңыз.'; $('sa').textContent=L?'В корзину':'Себетке салуу'; $('sa').dataset.add=k; $('sx').textContent=L?'Следующий сорт':'Кийинки сорт'; delete $('sc').dataset.f; size($('sc'),small?1.3:dpr>1?1.8:1.4); if(!$('sd').open)$('sd').showModal() }
$('sx').onclick=()=>show(SORT[(SORT.findIndex(s=>s.k===big.k)+1)%SORT.length].k); $('sd').addEventListener('close',()=>big=null);
$('sc').addEventListener('pointerdown',e=>{big.dn=e.clientX;$('sc').setPointerCapture(e.pointerId)}); $('sc').addEventListener('pointermove',e=>{if(big?.dn!=null){big.av=(e.clientX-big.dn)*.055;big.a+=big.av;big.dn=e.clientX}}); ['pointerup','pointercancel'].forEach(x=>$('sc').addEventListener(x,()=>{if(big)big.dn=null}));
const CL={avatar:'#2B2C52',mers:'#3A2338',rizamat:'#B8352F',huseyn:'#B9B52E',damski:'#7DA23A',sogdiana:'#A82740',preob:'#C4524A',manik:'#C23A3A',ketmen:'#C6C25A'};
function fly(b){ if(calm)return; const r=b.getBoundingClientRect(), q=$('cartb').getBoundingClientRect(), h=b.closest('dialog')||document.body; for(let i=0;i<7;i++){ const e=document.createElement('i'); e.className='fly'; e.style.cssText=`left:${r.left+r.width/2-8}px;top:${r.top}px;background:${CL[b.dataset.add]||'#4F8A3A'}`; h.append(e); const X=q.left+q.width/2-r.left-r.width/2, Y=q.top+q.height/2-r.top; e.animate([{transform:'translate(0,0) scale(1.2)'},{transform:`translate(${X*.35+(Math.random()-.5)*150}px,${Math.min(Y,0)*.55-70-Math.random()*90}px) scale(1)`,offset:.45},{transform:`translate(${X}px,${Y}px) scale(.35)`}],{duration:720+i*55,easing:'cubic-bezier(.35,0,.35,1)'}).onfinish=()=>e.remove() } setTimeout(()=>$('cartb').animate([{transform:'scale(1)'},{transform:'scale(1.14)'},{transform:'scale(1)'}],{duration:260}),760) }
// QR: кадр белгинин үстүнө келсе паспорт ачылат
{ const c=$('cam'),v=$('vf'),Q=[.74,.68]; let hold=0; const mv=e=>{ const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height; v.style.left=Math.min(.95,Math.max(.05,x))*100+'%'; v.style.top=Math.min(.95,Math.max(.05,y))*100+'%'; const ok=Math.hypot(x-Q[0],(y-Q[1])*r.height/r.width)<.11; v.classList.toggle('ok',ok); if(ok&&!hold)hold=setTimeout(()=>{hold=-1;$('pn').value='2027-0418';$('pf').requestSubmit()},520); if(!ok){if(hold>0)clearTimeout(hold);hold=0} };
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);mv(e)}); c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)mv(e)}); new ResizeObserver(()=>v.style.setProperty('--vh',v.offsetHeight+'px')).observe(v) }
// люффа: кабыгын сыйруу
{ const c=$('pc'),x=c.getContext('2d',{willReadFrequently:true}),g=new Image(); let ready=0,on=0,lx,ly,done=0,tot=1; 
 const txt=()=>$('pt').textContent=done?(L?'Готовая мочалка':'Даяр мочалка'):(L?'Сотрите кожуру':'Кабыгын сыйрып көрүңүз'); window.__pt=txt;
 g.onload=()=>{c.width=g.width;c.height=g.height;x.drawImage(g,0,0);ready=1;tot=cnt();txt()}; g.src='img/green.webp';
 const cnt=()=>{const d=x.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4*97)if(d[i]>60)n++;return n||1};
 const rub=e=>{ const r=c.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*c.width,Y=(e.clientY-r.top)/r.height*c.height; if(lx==null){lx=X;ly=Y} x.globalCompositeOperation='destination-out'; const n=Math.ceil(Math.hypot(X-lx,Y-ly)/12)+1; for(let i=0;i<=n;i++){const px=lx+(X-lx)*i/n,py=ly+(Y-ly)*i/n;x.beginPath();for(let k=0;k<9;k++){const a=k/9*6.283,q=c.width*.095*(.72+.5*Math.random());x[k?'lineTo':'moveTo'](px+Math.cos(a)*q,py+Math.sin(a)*q)}x.fill()} lx=X;ly=Y; if(!done&&Math.random()<.2&&cnt()/tot<.34){done=1;c.style.pointerEvents='none';txt();c.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'})} };
 c.addEventListener('pointerdown',e=>{on=1;lx=null;c.setPointerCapture(e.pointerId);if(ready&&!done)rub(e)}); c.addEventListener('pointermove',e=>{if((on||e.pointerType==='mouse')&&ready&&!done)rub(e)}); ['pointerup','pointercancel','pointerleave'].forEach(k=>c.addEventListener(k,()=>{on=0;lx=null})) }
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting)return; io.unobserve(e.target); e.target.classList.remove('wait');
 if(!calm&&(e.target.id==='st'||e.target.id==='fg'))e.target.querySelectorAll('b').forEach(b=>{const m=b.textContent.match(/^([\d,]+)(.*)$/);if(!m)return;const to=parseFloat(m[1].replace(',','.')),dc=m[1].includes(','),t1=performance.now();(function f(n){const k=Math.min(1,Math.max(0,(n-t1)/1300)),v=to*(1-(1-k)**3);b.textContent=(dc?v.toFixed(1).replace('.',','):Math.round(v))+m[2];if(k<1)requestAnimationFrame(f)})(t1)})
}),{threshold:.2}); ['mw','cal','st','fg'].forEach(i=>io.observe($(i)));
document.querySelectorAll('.map g.d').forEach((g,i)=>g.style.transitionDelay=i*70+'ms');
const d=new Date(Date.now()+864e5), iso=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); $('kd').min=iso; $('kd').value=iso;
const h=window.claude?.hot, boot=s=>{L=s?.L||0;cart=s?.cart||{};reg=s?.reg||reg;mine=s?.mine||[];draw();ar();requestAnimationFrame(tick)};
h?.snapshot?.(()=>({L,cart,reg,mine})); h?.ready?h.ready(boot):boot(h?.data);
}
