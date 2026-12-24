{
const SHOP='dukon/', sh=h=>SHOP+(h?'#'+h:'');
const $=i=>document.getElementById(i); let L=0; const t=a=>a[L];
const EV=[
 {v:0,k:['4 лайк','4 лайка'],d:['2020','2020'],x:['Чөптүн гүлүн телефонго тартып, блог ачат. Аары жөнүндөгү биринчи видеосуна төрт реакция келет.','Снимает на телефон цветы в траве и заводит блог. Первое видео, про пчелу, собирает четыре реакции.']},
 {v:6.3,k:['6,3 миң','6,3 тыс.'],d:['2023, май','2023, май'],x:['Кыргызча сүйлөй баштайт. Ошол эле видео орусча 200 миң, кыргызча 560 миң көрүлөт.','Начинает говорить по-кыргызски. Одно и то же видео: 200 тысяч просмотров на русском, 560 тысяч на кыргызском.']},
 {v:142,k:['142 миң','142 тыс.'],d:['2024, май','2024, май'],x:['Евробиримдиктин колдоосу менен 10 000 евро грант алат.','Получает грант 10 000 евро при поддержке Евросоюза.']},
 {v:508,k:['508 миң','508 тыс.'],d:['2026, январь','2026, январь'],x:['Бишкекте жашайт. Манастагы бакчаны ата-энеси карайт.','Живёт в Бишкеке. За садом в Манасе смотрят родители.']},
 {v:693,k:['693 миң','693 тыс.'],d:['2026, декабрь','2026, декабрь'],x:['Жайында Нидерландиянын чарбаларын кыдырып, көргөнүн кыргызча айтып берди.','Летом объехал хозяйства Нидерландов и рассказал о них по-кыргызски.']}];
const PR=[
 ['Limon.kg',['Бакчадан стартапка чейинки жолу','Путь от сада до стартапа'],'2024','https://limon.kg/ru/news:81006'],
 ['Ватериус',['Бир сааттык подкаст: жүзүм, люффа, блог','Часовой подкаст: виноград, люффа, блог'],'2026','https://www.youtube.com/watch?v=8GybVsAChd8'],
 ['Ош Шамы',['Багбандын кеңештери жана жүзүм сорттору','Советы садовода и сорта винограда'],'2023','https://oshshamy.kg/?p=4060'],
 ['Kursiv Media',['Казакстандагы сапары жана туризм жөнүндө ою','Поездка в Казахстан и мысли о туризме'],'2026','https://kz.kursiv.media/2026-09-16/aina-kyrgyzskogo-blogera-voshitili-tualety-na-charyne/'],
 ['ФАО',['Фермерлер тармактан кантип үйрөнөт: анын мисалы','Как фермеры учатся в сети: его пример'],'2026','https://www.fao.org/digital-villages-initiative/europe/news-and-articles/news-and-articles-detail/agritech-observe-1-how-farmers-learn-in-the-digital-age-international-day-special/ru']];
const LI=[['Instagram',['693 миң','693 тыс.'],['','' ],'https://www.instagram.com/fazenda.jld/'],['TikTok',['196 миң','196 тыс.'],['2026-жылдын январында','на январь 2026'],'https://www.tiktok.com/@fazenda.jld'],['YouTube',['18,5 миң','18,5 тыс.'],['',''],'https://www.youtube.com/@fazenda-kgz'],['Facebook',['Баракча','Страница'],['',''],'https://www.facebook.com/fazenda.jld/']];
const GT=[['ishkom','avatar','sap',['Жүзүм көчөтү','Саженцы винограда'],['Тогуз сорт, картасы менен','Девять сортов и карта']],['gul','anth','sun',['Гүлдөр','Цветы'],['Белекке, баасына карап','На подарок, по сумме']],['luffa','luffa','clay',['Люффа','Люффа'],['Мочалка, губка, урук','Мочалка, губка, семена']],['pasport','sap','mist',['Көчөт паспорту','Паспорт саженца'],['Номери боюнча табуу','Найти по номеру']]];

function vine(){
 const X=i=>110+i*240, Y=v=>372-v/693*262, P=EV.map((e,i)=>[X(i),Y(e.v)]);
 let d=`M-40 392C20 388 60 ${P[0][1]+6} ${P[0][0]} ${P[0][1]}`; for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],m=(b[0]-a[0])*.5; d+=`C${a[0]+m} ${a[1]-(i>1?26:0)} ${b[0]-m} ${b[1]+22} ${b[0]} ${b[1]}`} 
 const lf=(i,x,y,s,r)=>`<image href="img/leaf${i}.webp" width="${s}" height="${s}" x="${-s/2}" y="${-s*.86}" transform="translate(${x} ${y}) rotate(${r})" data-x="${x}" data-t="translate(${x} ${y}) rotate(${r})"/>`;
 $('vn').innerHTML=lf(0,P[0][0]+120,P[0][1]-2,70,-28)+lf(2,P[1][0]+124,P[1][1]-24,92,22)+lf(3,P[2][0]+118,P[2][1]-62,118,-34)+lf(0,P[3][0]+118,P[3][1]-30,96,26)+`<path class="dr" pathLength="1" d="${d}" fill="none" style="stroke:var(--cane)" stroke-width="13" stroke-linecap="round"/><path class="dr" pathLength="1" d="${d}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="3" transform="translate(0 -3)"/>`+lf(1,P[2][0]+10,P[2][1]+2,96,165)+lf(2,P[3][0]-6,P[3][1]+2,128,-168)+lf(1,P[3][0]+74,P[3][1]-14,84,150)+`<image class="gr" href="img/avatar.webp" height="236" width="182" x="${P[4][0]-92}" y="${P[4][1]-20}"/>`+P.map((p,i)=>`<text class="v" x="${i===4?p[0]-14:p[0]-(i>1?18:0)}" y="${p[1]-(i>1?34:26)}" text-anchor="middle">${t(EV[i].k)}</text>`).join('');
 $('ev').innerHTML=EV.map((e,i)=>`<li><img class="lf" src="img/leaf${i%4}.webp" alt=""><span class="k">${t(e.k)}</span><b>${t(e.d)}</b><span>${t(e.x)}</span></li>`).join('');
}
let left=0,t0=0;
const M={go:['Жалбырактарды кармап, четке ыргытыңыз.','Хватайте листья и отбрасывайте.'],near:['Жок, бул жерде эмес.','Нет, не здесь.'],hot:['Жакындадыңыз.','Уже близко.']};
let msg='go',won=0;
function say(){ $('ms').innerHTML=won?(L?`Нашли за ${won} сек. Семена есть и <a href="${sh('luffa')}">в магазине</a>.`:`${won} секундда таптыңыз. Уругу <a href="${sh('luffa')}">дүкөндө да бар</a>.`):t(M[msg]) }
function hide(){
 won=0;msg='go';t0=0; const n=26,cx=18+Math.random()*64,cy=22+Math.random()*56; let h=`<div class="pk" style="left:${cx}%;top:${cy}%"><svg viewBox="0 0 118 156" role="img" aria-label="Люффанын уругу"><path d="M4 10 114 4l-4 146-104 2z" style="fill:var(--paper)"/><path d="M4 10 114 4l-1 30L5 40z" style="fill:var(--sun)"/><text x="58" y="29" text-anchor="middle" style="font:800 19px var(--head);fill:var(--ink)">Люффа</text><g style="fill:var(--ink)"><ellipse cx="32" cy="66" rx="8" ry="13" transform="rotate(-24 32 66)"/><ellipse cx="62" cy="74" rx="8" ry="13" transform="rotate(38 62 74)"/><ellipse cx="90" cy="62" rx="8" ry="13" transform="rotate(8 90 62)"/><ellipse cx="38" cy="106" rx="8" ry="13" transform="rotate(74 38 106)"/><ellipse cx="72" cy="112" rx="8" ry="13" transform="rotate(-12 72 112)"/><ellipse cx="96" cy="96" rx="8" ry="13" transform="rotate(52 96 96)"/><ellipse cx="50" cy="134" rx="8" ry="13" transform="rotate(-60 50 134)"/></g></svg></div>`;
 const pts=[]; for(let r=0;r<4;r++)for(let c=0;c<6;c++)pts.push([(c+.5)/6*100+(Math.random()-.5)*8+(r%2?4:-4),(r+.5)/4*100+(Math.random()-.5)*10]); pts.push([cx-4,cy-3],[cx+5,cy+4]);
 h+=pts.map(([x,y],i)=>{const s=25+Math.random()*8;return `<button aria-label="Жалбырак ${i+1}" style="left:${x}%;top:${y}%;width:max(${s}%,130px);--a:${Math.round(Math.random()*360)}deg;--dx:${Math.round((Math.random()-.5)*260)}px;--dy:${Math.round(80+Math.random()*120)}px" data-x="${x}" data-y="${y}"><img src="img/leaf${i%4}.webp" alt=""></button>`}).join('');
 const b=$('bed'); b.innerHTML=h; b.dataset.cx=cx; b.dataset.cy=cy; say();
}
function off(l,dx,dy){ if(won||l.classList.contains('off'))return; if(!t0)t0=performance.now(); l.classList.remove('dr'); l.style.setProperty('--dx',dx+'px'); l.style.setProperty('--dy',dy+'px'); l.classList.add('off'); l.tabIndex=-1;
 const B=$('bed').getBoundingClientRect(), cx=$('bed').dataset.cx*B.width/100, cy=$('bed').dataset.cy*B.height/100;
 const far=(q,u,v)=>Math.hypot(q.dataset.x*B.width/100-cx-u,q.dataset.y*B.height/100-cy-v), on=()=>[...$('bed').querySelectorAll('button:not(.off)')];
 const open=[[0,0],[-34,-44],[34,-44],[-34,44],[34,44]].filter(([u,v])=>!on().some(q=>far(q,u,v)<q.offsetWidth*.43)).length;
 if(open>=3){won=Math.max(1,Math.round((performance.now()-t0)/1000)); on().forEach(q=>{if(far(q,0,0)<q.offsetWidth*.5+52){const a=Math.atan2(q.dataset.y-$('bed').dataset.cy,q.dataset.x-$('bed').dataset.cx); q.style.setProperty('--dx',Math.cos(a)*260+'px'); q.style.setProperty('--dy',Math.sin(a)*260+'px'); q.classList.add('off')}})}
 else msg=far(l,0,0)<150?'hot':'near'; say() }
let g=null;
$('bed').addEventListener('pointerdown',e=>{const l=e.target.closest('button');if(!l||won)return;g={l,x:e.clientX,y:e.clientY,dx:0,dy:0};l.setPointerCapture(e.pointerId);l.classList.add('dr')});
$('bed').addEventListener('pointermove',e=>{if(!g)return;g.dx=e.clientX-g.x;g.dy=e.clientY-g.y;g.l.style.transform=`translate(calc(-50% + ${g.dx}px),calc(-50% + ${g.dy}px)) rotate(calc(var(--a) + ${g.dx*.12}deg)) scale(1.06)`});
const up=()=>{if(!g)return;const {l,dx,dy}=g,m=Math.hypot(dx,dy);g=null;l.style.transform='';if(m<8)off(l,(Math.random()-.5)*260,160);else off(l,dx*1.7+Math.sign(dx)*60,dy*1.7+60)};
$('bed').addEventListener('pointerup',up); $('bed').addEventListener('pointercancel',up);
$('bed').addEventListener('click',e=>{const l=e.target.closest('button');if(l&&e.detail===0)off(l,120,160)});
$('again').onclick=hide;
const stat=[...document.querySelectorAll('[data-ru]')]; stat.forEach(e=>e.dataset.ky=e.innerHTML);
document.querySelectorAll('[data-shop]').forEach(a=>a.href=sh(a.dataset.shop));
function draw(){
 document.documentElement.lang=L?'ru':'ky'; $('ky').setAttribute('aria-pressed',!L); $('ru').setAttribute('aria-pressed',!!L); stat.forEach(e=>e.innerHTML=L?e.dataset.ru:e.dataset.ky); split(); vine(); say(); if($('pl'))pl();
 $('pr').innerHTML=PR.map(p=>`<li><a href="${p[3]}"><b>${p[0]}</b><span>${t(p[1])}</span><i>${p[2]}</i></a></li>`).join('');
 $('li').innerHTML=LI.map(l=>`<li><a href="${l[3]}"><span>${l[0]}<small>${t(l[2])}</small></span><b>${t(l[1])}</b></a></li>`).join('');
 $('gt').innerHTML=GT.map(g=>`<a href="${sh(g[0])}" style="background:var(--${g[2]})">${g[0]==='ishkom'?'<canvas id="gc" width="644" height="837"></canvas><img class="cane" src="img/cane.webp" alt="">':`<img class="${g[1]}" src="img/${g[1]}.webp" alt="">`}<div><b>${t(g[3])}</b>${t(g[4])}</div></a>`).join('');
 requestAnimationFrame(()=>{scrollFilm();secs()});
}
$('ky').onclick=()=>{L=0;draw()}; $('ru').onclick=()=>{L=1;draw()};
// ---- кыймыл
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, cv=$('cv'), cx=cv.getContext('2d'), small=innerWidth<861, step=1;
const FR={}, scr=u=>new Promise(r=>{const e=document.createElement('script');e.src=u;e.onload=e.onerror=r;document.head.append(e)});
const dec=(o,k)=>Promise.all(Object.keys((window.KADR||{})[k]||{}).filter(i=>KADR[k][i]).map(i=>new Promise(r=>{const m=new Image();m.onload=()=>{m.ok=1;last=-1;r()};m.onerror=r;m.src='data:image/webp;base64,'+KADR[k][i];KADR[k][i]='';o['i'+i]=m})));
const img=v=>{const r=Math.round(v),h=Math.floor(v); if(v>59&&Math.abs(v-h-.5)<.25&&FR['i'+(1000+h)]?.ok)return FR['i'+(1000+h)]; for(let k=0;k<108;k++)for(const j of[r-k,r+k]){const m=FR['i'+j];if(m&&m.ok)return m}};
let goal=59, cur=calm?59:0, playing=!calm, last=-1;
function paint(){ const d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight; if(cv.width!==Math.round(W*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)} const m=img(cur); if(!m)return; cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);cx.imageSmoothingQuality='high';
 const s0=Math.max(W/1280,H/800); let s=s0,x=W-1280*s,y=(H-800*s)/2+46*Math.max(0,1-Math.max(0,cur-59)/16);
 if(W<861){ const p=Math.min(1,Math.max(0,(cur-59)/9)), e=p*p*(3-2*p), pt=H-$('pan').offsetHeight, hb=$('h1').offsetTop+$('h1').offsetHeight+106, sA=Math.max(.42,(pt-hb)/752), sB=Math.max(sA,pt/800); s=sA+(sB-sA)*e; y=pt-800*s;
  const B=[1200,1190,1172,1143,1105,1062,1019,979,949,932,928,928,928], q=Math.max(0,Math.min(11.99,(cur-59)/4)), j=Math.floor(q), bx=B[j]+(B[j+1]-B[j])*(q-j); x=Math.max(W-1280*s,W*.5-bx*s) }
 cx.drawImage(m,x,y,1280*s,800*s) }
function scrollFilm(){ if(calm)return; const R=$('bashy').getBoundingClientRect(), p=Math.min(1,Math.max(0,-R.top/(R.height-innerHeight))); goal=p>.14?107:59; if(p>.02&&playing){playing=false;cur=59} count() }
function count(){ const q0=(cur-59)/48, a=Math.min(1,Math.max(0,q0/.16)); if(playing)return; 
 $('say').style.opacity=$('br').style.opacity=1-a; if(innerWidth>860)$('say').style.transform=`translateY(${-a*70}px)`; $('say').style.visibility=$('br').style.visibility=a>=1?'hidden':'visible';
 const q=Math.min(1,Math.max(0,(q0-.14)/.8)); $('cnt').style.opacity=Math.min(1,Math.max(0,(q0-.12)/.1));
 const n=q>=1?693000:Math.round(693000*q**2.4); $('cn').innerHTML=n<1000?`<i>${n}</i>`:`<i>${Math.floor(n/1000)}</i><i>${String(n%1000).padStart(3,'0')}</i>`; const y=L?'подписчиков в Instagram, декабрь 2026':'Instagram жазылуучусу, 2026-жылдын декабры'; if($('cy').textContent!==y)$('cy').textContent=y }
function secs(){ if(calm)return; const vh=innerHeight, pr=(e,a,b)=>{const r=e.getBoundingClientRect();return Math.min(1,Math.max(0,(vh*a-r.top)/(vh*(a-b)+0)))};
 const v=pr($('vn'),.92,.18); $('vn').querySelectorAll('.dr').forEach(e=>{e.style.strokeDasharray=1;e.style.strokeDashoffset=1-v});
 const X=-40+v*1150; $('vn').querySelectorAll('image[data-x]').forEach(e=>{const k=Math.min(1,Math.max(0,(X-e.dataset.x)/110));e.setAttribute('transform',e.dataset.t+` scale(${Math.max(.001,k)})`)});
 const gr=$('vn').querySelector('.gr'); if(gr)gr.style.opacity=Math.min(1,Math.max(0,(v-.86)/.12)); $('vn').querySelectorAll('.v').forEach((e,i)=>e.style.opacity=Math.min(1,Math.max(0,(X-(110+i*240)+60)/60)));
 const q=pr($('qt'),.86,.36), sp=$('qt').children; [...sp].forEach((e,i)=>e.style.setProperty('--o',.16+.84*Math.min(1,Math.max(0,q*sp.length*1.15-i)))) }
function split(){ if(calm)return; const e=$('qt'), s=e.textContent; e.innerHTML=s.split(' ').map(w=>`<span>${w}</span>`).join(' ') }
// бакча: баскан жерге өсүмдүк чыгат
let np=0; const pl=()=>$('pl').textContent=np<8?(L?'Нажмите на поле, и сад вырастет.':'Талааны басыңыз, бакча өсөт.'):(L?`Вы посадили растений: ${np-7}.`:`Сиз ${np-7} өсүмдүк тиктиңиз.`);
function plant(x,y,s){ const G=$('gd'), e=document.createElement('div'), h=90*s; e.style.cssText=`left:${x}px;top:${y-h}px;width:${70*s}px;height:${h}px;margin-left:${-35*s}px`; const b=(Math.random()-.5)*26; e.innerHTML=`<svg width="10" height="${h}" viewBox="0 0 10 90"><path d="M5 90C${5+b} 60 ${5-b} 30 5 8" fill="none" style="stroke:var(--leaf)" stroke-width="4" stroke-linecap="round"/></svg>`+[[-36,18,54,-52],[34,30,50,48],[0,-14,60,8]].map((l,i)=>`<img alt="" src="img/leaf${(np+i)%4}.webp" style="width:${l[2]*s}px;left:${(35+l[0]-l[2]/2)*s}px;top:${(l[1]-l[2]/2)*s}px;transform:rotate(${l[3]+(Math.random()-.5)*30}deg)">`).join(''); G.append(e); np++; if(G.children.length>70)G.firstChild.remove(); pl() }
$('kyial').addEventListener('click',e=>{if(e.target.closest('a'))return;const G=$('gd'),r=G.getBoundingClientRect();plant(e.clientX-r.left,r.height+4-Math.random()*46,(innerWidth<861?.75:1.1)+Math.random()*.6)});
// эшиктеги жүзүм айланат
const TF=[]; let ga=0;
let gv=0,uz=0;
function gate(){ const c=$('gc'); if(!c)return; const r=c.getBoundingClientRect(); if(r.bottom<-200||r.top>innerHeight+400)return; if(!uz){uz=1;if(window.UZUM&&UZUM.init())scr('kadr/uz_avatar.js');else{const m=new Image();m.onload=()=>c.getContext('2d').drawImage(m,0,0,c.width,c.height);m.src='img/uzum0.webp'}} ga+=((calm?0:(innerHeight-r.top)/260+gv)-ga)*.12; if(Math.abs(ga-(c._a??9))<.002)return; if(window.UZUM&&UZUM.draw(c,'avatar',ga))c._a=ga }
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting)return; io.unobserve(e.target);
 if(e.target.id==='gd'){const w=$('gd').clientWidth,h=$('gd').clientHeight;[.05,.2,.34,.5,.66,.81,.95].forEach((u,i)=>setTimeout(()=>plant(u*w,h+6-(i%2)*14,(innerWidth<861?1:1.5)+Math.random()*.8),calm?0:i*130))}
 if(e.target.id==='li'&&!calm)e.target.querySelectorAll('b').forEach(b=>{const m=b.textContent.match(/^([\d,]+)(.*)$/);if(!m)return;const to=parseFloat(m[1].replace(',','.')),t1=performance.now(),dec=m[1].includes(',');(function f(n){const k=Math.min(1,(n-t1)/1100),v=to*(1-(1-k)**3);b.textContent=(dec?v.toFixed(1).replace('.',','):Math.round(v))+m[2];if(k<1)requestAnimationFrame(f)})(t1)})
}),{threshold:.25});
let t00=0,lt=0;
function tick(n){ if(playing&&document.visibilityState==='visible'){ if(!t00&&FR.i0?.ok&&FR.i12?.ok)t00=n; if(t00){const f=Math.min(59,(n-t00)/1000*22); cur=f; if(f>=59){cur=59;playing=false}} }
 const dt=Math.min(.05,(n-lt)/1000||0); lt=n; if(!playing&&!calm&&cur!==goal){ const s=dt*14.5; cur=goal>cur?Math.min(goal,cur+s):Math.max(goal,cur-s*1.5); count() }
 const c=Math.round(cur*2)/2; if(c!==last){last=c;paint()} gate(); requestAnimationFrame(tick) }
const seq=async()=>{ for(const p of ['a','b','c','d','e']){ await scr(`kadr/film_${p}.js`); await dec(FR,'film'); if(p==='a'){last=-1; if(!FR.i0?.ok){playing=false;cur=59}} } };
$('stage').addEventListener('click',e=>{if(e.target===cv&&scrollY<40&&cur===59&&!playing&&!calm){t00=0;playing=true;cur=0}});
addEventListener('scroll',()=>{scrollFilm();secs()},{passive:true}); addEventListener('resize',()=>{last=-1;scrollFilm();secs()});
const h=window.claude?.hot, boot=s=>{L=s?.L||0;draw();hide();seq();requestAnimationFrame(tick);io.observe($('gd'));io.observe($('li'))}; h?.snapshot?.(()=>({L})); h?.ready?h.ready(boot):boot(h?.data);
}
