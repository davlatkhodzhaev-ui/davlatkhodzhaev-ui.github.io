// Opening animation of the cafe's logo on the guest page (only cafes that have one).
// It is the animation the owner chose for Мараканд: «2 · Гул очилиши» with lettering «A · Классик».
// Plays each time the guest opens the page, and again when they come back after being away for 5 minutes or more.
// A tap skips it. If the pictures are not loaded within 1.5 s it is skipped, so a slow phone never waits on a blank screen.
(function(){
 if(window.KAFE_NOINTRO)return;
 var slug=(new URLSearchParams(location.search).get('c')||'demo').toLowerCase().replace(/[^a-z0-9-]/g,'');
 var S={demo:{dir:'intro/marakand/',word:'MARAKAND',color:'#B85442',bg:'#FCF3E6'}}[slug];
 if(!S)return;
 var AWAY=5*60*1000, WAIT=1500, END=2.3, HOLD=0.5, FADE=350;
 // the logo is built from 8 pieces; numbers are in logo units (the whole logo is 1000 × 955)
 var BW=1000,BH=955,C=[500,477];
 var P=[[1,"leaf",510.88,0.71,486,466,769.9,211.7],[2,"leaf",0.71,1.43,485,466,228,212.6],[3,"almond",435.25,56.72,126,241,498.3,177.6],[4,"almond",684.98,418.48,258,120,813.1,478.1],[5,"almond",60.65,424.19,250,118,184.4,483],[6,"leaf",2.5,487.33,484,467,227.9,741.7],[7,"leaf",510.88,487.33,488,467,770.2,740],[8,"almond",436.32,655.73,125,242,498.8,775.9]];
 // lettering A (Cinzel 600): cap height, ascent, descent (em), tracking (em)
 var CAP=.70,ASC=.976,DESC=.372,TRK=.10;
 var cl=function(x){return x<0?0:x>1?1:x},pr=function(t,a,d){return cl((t-a)/d)},eo=function(x){return 1-Math.pow(1-x,3)},
     eio=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=function(x,s){return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
 var ang=function(p){return Math.atan2(p[7]-C[1],p[6]-C[0])},ord=function(a){return((ang(a.p)+Math.PI*.5)+Math.PI*2)%(Math.PI*2)};
 var imgs=P.map(function(p){var im=new Image();im.decoding='async';im.src=S.dir+'p'+p[0]+'.webp';return im});
 var font=null,fontP=Promise.resolve();
 try{font=new FontFace('KafeIntroA','url('+S.dir+'cinzel.woff2) format("woff2")',{weight:'400 900'});fontP=font.load().then(function(f){document.fonts.add(f)}).catch(function(){})}catch(e){}
 var ready=Promise.all(imgs.map(function(im){return im.decode?im.decode().catch(function(){}):new Promise(function(r){im.onload=im.onerror=r})}).concat([fontP]));
 var css=document.createElement('style');
 css.textContent='#kin{position:fixed;inset:0;z-index:9999;background:'+S.bg+';opacity:1;transition:opacity '+FADE+'ms ease;touch-action:none;cursor:pointer}'+
  '#kin.out{opacity:0;pointer-events:none}#kin .lk{position:absolute;left:50%;top:50%;display:flex;align-items:center;will-change:transform}'+
  '#kin .lg{position:relative;flex:none}#kin .lg img{position:absolute;display:block;will-change:transform,opacity;-webkit-user-drag:none;user-select:none}'+
  '#kin .tx{flex:none;overflow:hidden;white-space:nowrap;color:'+S.color+';line-height:1;padding:.12em 0;font-family:KafeIntroA,serif;font-weight:600}#kin .tx span{display:inline-block}';
 (document.head||document.documentElement).appendChild(css);
 var on=null;
 function play(){
  if(on||!document.body)return;
  var ov=document.createElement('div');ov.id='kin';ov.setAttribute('role','img');ov.setAttribute('aria-label',S.word);
  var lock=document.createElement('div');lock.className='lk';var logo=document.createElement('div');logo.className='lg';var tx=document.createElement('div');tx.className='tx';
  lock.appendChild(logo);lock.appendChild(tx);ov.appendChild(lock);document.body.appendChild(ov);
  var leaves=[],alm=[];
  P.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
   im.style.left=p[2]/BW*100+'%';im.style.top=p[3]/BH*100+'%';im.style.width=p[4]/BW*100+'%';
   im.style.transformOrigin=((p[6]-p[2])/p[4]*100)+'% '+((p[7]-p[3])/p[5]*100)+'%';im.style.opacity=0;
   logo.appendChild(im);(p[1]=='leaf'?leaves:alm).push({p:p,el:im})});
  alm.sort(function(a,b){return ord(a)-ord(b)});leaves.sort(function(a,b){return ord(a)-ord(b)});
  tx.innerHTML=S.word.split('').map(function(c){return '<span>'+c+'</span>'}).join('');
  var L8=[].slice.call(tx.children),L=100,shift=0,fs=10,raf=0,t0=0,done=false,timer=0;
  function layout(){var W=innerWidth,H=innerHeight;
   var fit=function(h){fs=0.36*h/CAP;tx.style.fontSize=fs+'px';L8.forEach(function(s,i){s.style.marginRight=i<L8.length-1?TRK+'em':'0'});return h*BW/BH+0.24*h*BW/BH+tx.scrollWidth};
   var h=Math.min(H*0.3,W*0.6),w=fit(h);if(w>W*0.84){h*=W*0.84/w;fit(h)}
   L=h*BW/BH;logo.style.width=L+'px';logo.style.height=h+'px';tx.style.marginLeft=0.24*L+'px';
   var base=(fs-(ASC+DESC)*fs)/2+ASC*fs;tx.style.transform='translateY('+(fs/2-(base-CAP*fs/2))+'px)';shift=(0.24*L+tx.offsetWidth)/2}
  function set(el,dx,dy,r,s,o){el.style.transform='translate('+dx+'px,'+dy+'px) rotate('+r+'deg) scale('+s+')';el.style.opacity=o}
  function frame(t){var k=L/BW,th=-90*(1-eo(pr(t,0,1.5))),c=Math.cos(th*Math.PI/180),sn=Math.sin(th*Math.PI/180);
   leaves.forEach(function(q,i){var p=q.p,s=Math.max(0,back(pr(t,i*0.04,1.3),1.2)),vx=p[6]-C[0],vy=p[7]-C[1],nx=C[0]+s*(c*vx-sn*vy),ny=C[1]+s*(sn*vx+c*vy);
    set(q.el,(nx-p[6])*k,(ny-p[7])*k,th,s,cl(pr(t,i*0.04,0.25)))});
   alm.forEach(function(q,j){var a=pr(t,0.8+j*0.08,0.5);set(q.el,0,0,0,0.4+0.6*back(a,1.6),eo(a))});
   var lx=(1-eio(pr(t,1.1,0.85)))*shift,e=eio(pr(t,1.35,0.95));tx.style.clipPath='inset(0 '+((1-e)*100)+'% 0 0)';
   L8.forEach(function(s,i){set(s,(1-e)*(i-3.5)*0.12*fs,0,0,1,1)});
   lock.style.transform='translate(-50%,-50%) translateX('+lx+'px)'}
  function finish(){if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(timer);ov.classList.add('out');setTimeout(function(){ov.remove();on=null},FADE+40)}
  ov.addEventListener('pointerdown',finish);
  on={finish:finish};
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var go=function(){if(done)return;layout();
   if(still){frame(END);timer=setTimeout(finish,1000);return}
   frame(0);t0=performance.now();
   var tick=function(now){var t=(now-t0)/1000;frame(Math.min(t,END));if(t>=END+HOLD){finish();return}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)};
  var gave=false;timer=setTimeout(function(){if(!gave){gave=true;finish()}},WAIT);
  ready.then(function(){if(gave||done)return;gave=true;clearTimeout(timer);go()});
 }
 window.KafeIntro={play:play};
 // the guest page sets this just before it moves to a table it read from a sticker: that is not a new visit
 var skip=false;try{skip=sessionStorage.getItem('kafe-intro-skip')==='1';sessionStorage.removeItem('kafe-intro-skip')}catch(e){}
 if(!skip){if(document.body)play();else document.addEventListener('DOMContentLoaded',play)}
 var hid=0;
 document.addEventListener('visibilitychange',function(){if(document.hidden){hid=Date.now();return}if(hid&&Date.now()-hid>=AWAY)play();hid=0});
})();
