// Shared by the four pages: guest, waiter, kitchen, owner.
// The address and key below are public by design: with them a page can only call the database functions meant for it.
const KAFE={url:'https://ottiwccdgfutkrwiarkf.supabase.co',key:'sb_publishable_wMI-QBRqmscVupw_oUPp9A_Up7LjRuH'};
const API=(window.KAFE_API||KAFE.url)+'/rest/v1/rpc/';
const qs=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f=n=>Math.round(n).toLocaleString('ru-RU').replace(/[\u00a0\u202f]/g,' ');
const hm=t=>{const d=new Date(t*1000);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const hh=h=>String(h%24).padStart(2,'0')+':00';
const fd=d=>String(d).slice(8,10)+'.'+String(d).slice(5,7);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ic={home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',menu:'<path d="M7 3v8a2 2 0 0 0 4 0V3M9 3v18M17 3c-2 2-3 5-3 8h3zm0 8v10"/>',cart:'<path d="M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0"/>',orders:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',more:'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',promo:'<path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.1 8.1a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7z"/><circle cx="8.2" cy="8.2" r="1.3"/>',prof:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-3.7 3.7-5.5 7.5-5.5s6.9 1.8 7.5 5.5"/>',find:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
const stars=n=>`<span class="sr" aria-label="${n} из 5">${[1,2,3,4,5].map(k=>STAR.replace('<svg','<svg class="'+(k<=n?'on':'')+'"')).join('')}</span>`;
const setBrand=c=>document.documentElement.style.setProperty('--brand','#'+c.color);
const who=o=>o.kind==='pickup'?'Самовывоз':o.kind==='delivery'?'Доставка':'Стол '+o.tbl;
const ctc=o=>o.kind&&o.kind!=='hall'?`<p class="cti"><b>${esc(o.cname||'')}</b> · ${esc(o.cphone||'')}${o.addr?`<br>${esc(o.addr)}`:''}</p>`:'';
const telb=o=>o.kind&&o.kind!=='hall'&&o.cphone?`<a class="btn c s sf" href="tel:${esc(o.cphone)}" style="text-decoration:none">Позвонить</a>`:'';
const logo=c=>c.logo?`<img class="logo" src="${esc(c.logo)}" alt="">`:`<div class="logo">${esc((c.name||'?').trim().charAt(0).toUpperCase())}</div>`;
const th=d=>d.ph?`<img src="${esc(d.ph)}" alt="">`:esc(d.e||'');
const plb=n=>{n=Math.abs(n)%100;const k=n%10;return n>10&&n<20?'баллов':k===1?'балл':k>=2&&k<=4?'балла':'баллов'};
const tgl=t=>(t.includes('s')?' · острое':'')+(t.includes('v')?' · без мяса':'');

async function rpc(fn,args){
  let r;
  try{r=await fetch(API+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KAFE.key,Authorization:'Bearer '+KAFE.key},body:JSON.stringify(args||{})})}
  catch(e){throw Object.assign(new Error('net'),{code:'net'})}
  let j=null;try{j=await r.json()}catch(e){}
  if(!r.ok)throw Object.assign(new Error('api'),{code:(j&&j.message)||'net'});
  return j;
}

// ---------- staff pages ----------
// cfg: {page, roles, title, attn(state)->ids that need a sound, render(X)->html, act(a,id,X,el)->promise|undefined, input?(el,X)}
function staff(cfg){
  const slug=(qs.get('c')||'').toLowerCase().replace(/[^a-z0-9-]/g,''),LSK='kafe-key:'+slug+':'+cfg.page;
  let key=qs.get('k')||'';
  try{if(key){localStorage.setItem(LSK,key);history.replaceState(null,'',location.pathname+'?c='+slug)}else key=localStorage.getItem(LSK)||''}catch(e){}
  const X={slug,key,s:null,rev:0,fail:0,denied:'',snd:false,seen:null,ui:{},busy:false,toast:'',off:0};
  let AC=null,WL=null,tm=null,tt=null;
  X.now=()=>Date.now()/1000+X.off;
  X.min=t=>Math.max(0,Math.floor((X.now()-t)/60));
  X.toastMsg=(m,ms)=>{X.toast=m;draw();clearTimeout(tt);tt=setTimeout(()=>{X.toast='';draw()},ms||3500)};
  function beep(n){
    if(!AC)return;
    try{for(let i=0;i<n;i++){const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+i*.3;o.type='sine';o.frequency.value=i%2?1175:880;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.5,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.24);o.start(t0);o.stop(t0+.26)}}catch(e){}
    try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}
  }
  async function wake(){try{if(navigator.wakeLock&&!document.hidden)WL=await navigator.wakeLock.request('screen')}catch(e){}}
  async function sndOn(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();await AC.resume()}catch(e){}await wake();X.snd=true;beep(1);draw()}
  function head(){const c=X.s.cafe;return `<div class="hd">${logo(c)}<div style="flex:1"><h1>${esc(c.name)}</h1><span class="role">${cfg.title}</span></div><span class="tag ${X.fail>1?'x':'g'}" id="net">${X.fail>1?'нет связи':'на связи'}</span></div>`}
  function draw(force){
    const a=document.activeElement;
    if(!force&&a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&$('app').contains(a)){const n=$('net');if(n){n.className='tag '+(X.fail>1?'x':'g');n.textContent=X.fail>1?'нет связи':'на связи'}return}
    let h='';
    if(X.denied)h=`<div class="ctr"><b>${X.denied==='role'?'Эта ссылка для другой страницы':'Нет доступа'}</b><p class="mu">${X.denied==='role'?'Откройте ссылку, которую владелец дал именно для этой страницы.':'Откройте ссылку, которую дал владелец кафе. Если ссылка не работает, попросите новую.'}</p></div>`;
    else if(!X.s)h=`<div class="ctr">${X.fail>1?`<b>Нет связи</b><p class="mu">Проверьте интернет. Страница подключится сама.</p>`:`<p class="mu">Загрузка…</p>`}</div>`;
    else h=(X.fail>1?`<div class="offl">Нет связи — данные могли устареть</div>`:'')+head()+(cfg.sound!==false&&!X.snd?`<div class="snd"><span>Включите звук, чтобы не пропустить заказ</span><button class="btn c s" data-a="snd">Включить</button></div>`:'')+cfg.render(X)+(X.toast?`<div class="dock"><div class="toast">${esc(X.toast)}</div></div>`:'')+'<div style="height:24px"></div>';
    $('app').innerHTML=h;
  }
  X.draw=draw;
  async function tick(force){
    clearTimeout(tm);
    if(!slug||!key){X.denied='key';draw();return}
    const t0=Date.now();
    try{
      const r=await rpc('s_state',{p_slug:slug,p_key:key,p_rev:force?0:X.rev});
      const was=X.fail;X.fail=0;X.denied='';
      if(!r.same){
        if(!cfg.roles.includes(r.role)){X.denied='role';draw(true);return}
        X.off=r.now-(t0+Date.now())/2000;X.s=r;X.rev=r.rev;setBrand(r.cafe);document.title=cfg.title+' — '+r.cafe.name;
        const ids=new Set(cfg.attn?cfg.attn(r):[]);
        if(X.seen&&[...ids].some(i=>!X.seen.has(i)))beep(3);
        X.seen=ids;draw(force);
      }else if(was>1)draw();
    }catch(e){
      if(e.code==='forbidden'){X.denied='key';X.s=null;draw(true);return}
      X.fail++;if(X.fail===2||!X.s)draw();
    }
    tm=setTimeout(tick,window.KAFE_POLL||4000);
  }
  X.refresh=()=>tick(true);
  document.addEventListener('click',async e=>{
    const el=e.target.closest('[data-a]');if(!el||el.disabled)return;
    const a=el.dataset.a,id=el.dataset.id;
    if(a==='snd')return sndOn();
    if(X.busy)return;
    let p;try{p=cfg.act(a,id,X,el)}catch(err){p=null}
    if(p&&p.then){
      X.busy=true;el.disabled=true;
      try{await p}catch(err){X.toastMsg({net:'Нет связи. Попробуйте ещё раз',busy:'На столе есть невыданные заказы',forbidden:'Нет доступа',bad_price:'Проверьте цену',bad_title:'Напишите заголовок: от 2 до 60 букв',bad_body:'Описание слишком длинное',too_many:'Уже 10 акций. Удалите лишнюю',bad_promo:'Акция уже удалена, обновляю',bad_hours:'Проверьте часы',bad_cb:'Процент: от 0 до 30',no_member:'Гость с таким номером не найден'}[err.code]||(err.code==='bad_state'?'Уже изменено, обновляю':'Не получилось. Попробуйте ещё раз'))}
      X.busy=false;await tick(true);
    }else draw(true);
  });
  if(cfg.input)document.addEventListener('input',e=>cfg.input(e.target,X));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(X.snd)wake()}});
  setInterval(()=>{if(X.s&&!X.busy)draw()},30000);
  draw();tick(true);
  return X;
}
