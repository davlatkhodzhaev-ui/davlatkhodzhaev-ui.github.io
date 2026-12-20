// Opening animation of the cafe's logo on the guest page (only cafes whose look in brand.js has one).
//   bloom — Мараканд: «2 · Гул очилиши» with lettering «A · Классик», the variant the owner chose.
//   trace — Фенер: each letter is drawn as an outline and then filled, then «ресто • кафе» and «Слияние традиций»
//           are drawn and revealed (the same motion as the opening of the Фенер reel).
//   drops — Ankara: «1 · Томчилар» from the Ankara logo animation: the flame rises, its red part fills, the drops fall in,
//           «Ankara» is written, then «by» and the Kelechek badge.
//   plate — Zaman: the gold crescent draws itself in the dark, the flower turns into place, ZAMAN rises, the knot, lines and
//           «вкус времени» appear, then warm light reveals the carved plate with the mountains and the yurt, and a gold shine passes over.
//   board — the five cafes of the «5 кафе белги анимацияси» board (Али-Баба, Asmo, Lazzat, Хурма, Аянт), each with its own
//           motion from that board; brand/<key>/logo.json says which one.
// Plays each time the guest opens the page, and every time they come back to it from another app or a locked screen.
// A tap skips it. If the pictures are not loaded within 2.5 s it is skipped, so a slow phone never waits long on a blank screen.
(function(){
 if(window.KAFE_NOINTRO)return;
 var B=window.KAFE_BRAND,S=B&&B.intro;
 if(!S)return;
 var DIR=B.root+S.dir,WAIT=2500,FADE=350;
 var cl=function(x){return x<0?0:x>1?1:x},pr=function(t,a,d){return cl((t-a)/d)},eo=function(x){return 1-Math.pow(1-x,3)},
     eio=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},back=function(x,s){return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)},
     p1o=function(x){return 1-(1-x)*(1-x)},p1io=function(x){return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2},sio=function(x){return -(Math.cos(Math.PI*x)-1)/2};
 var css=document.createElement('style');
 css.textContent='#kin{position:fixed;inset:0;z-index:9999;background:'+S.bg+';opacity:1;transition:opacity '+FADE+'ms ease;touch-action:none;cursor:pointer}'+
  '#kin.out{opacity:0;pointer-events:none}#kin .lk{position:absolute;left:50%;top:50%;display:flex;align-items:center;will-change:transform}'+
  '#kin .lg{position:relative;flex:none}#kin .lg img{position:absolute;display:block;will-change:transform,opacity;-webkit-user-drag:none;user-select:none}'+
  '#kin .lg svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}'+
  '#kin .tx{flex:none;overflow:hidden;white-space:nowrap;color:'+(S.color||'#000')+';line-height:1;padding:.12em 0;font-family:KafeIntroA,serif;font-weight:600}#kin .tx span{display:inline-block}';
 (document.head||document.documentElement).appendChild(css);
 var dec=function(im){return im.decode?im.decode().catch(function(){}):new Promise(function(r){im.onload=im.onerror=r})};

 // ---------- bloom (Мараканд) ----------
 function bloom(){
  var BW=1000,BH=955,C=[500,477];
  var P=[[1,"leaf",510.88,0.71,486,466,769.9,211.7],[2,"leaf",0.71,1.43,485,466,228,212.6],[3,"almond",435.25,56.72,126,241,498.3,177.6],[4,"almond",684.98,418.48,258,120,813.1,478.1],[5,"almond",60.65,424.19,250,118,184.4,483],[6,"leaf",2.5,487.33,484,467,227.9,741.7],[7,"leaf",510.88,487.33,488,467,770.2,740],[8,"almond",436.32,655.73,125,242,498.8,775.9]];
  var CAP=.70,ASC=.976,DESC=.372,TRK=.10;
  var ang=function(p){return Math.atan2(p[7]-C[1],p[6]-C[0])},ord=function(a){return((ang(a.p)+Math.PI*.5)+Math.PI*2)%(Math.PI*2)};
  var imgs=P.map(function(p){var im=new Image();im.decoding='async';im.src=DIR+'p'+p[0]+'.webp';return im});
  var fontP=Promise.resolve();
  try{var font=new FontFace('KafeIntroA','url('+DIR+'cinzel.woff2) format("woff2")',{weight:'400 900'});fontP=font.load().then(function(f){document.fonts.add(f)}).catch(function(){})}catch(e){}
  var ready=Promise.all(imgs.map(dec).concat([fontP]));
  return {ready:ready,END:2.3,HOLD:0.5,build:function(lock){
   var logo=document.createElement('div');logo.className='lg';var tx=document.createElement('div');tx.className='tx';lock.appendChild(logo);lock.appendChild(tx);
   var leaves=[],alm=[];
   P.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
    im.style.left=p[2]/BW*100+'%';im.style.top=p[3]/BH*100+'%';im.style.width=p[4]/BW*100+'%';
    im.style.transformOrigin=((p[6]-p[2])/p[4]*100)+'% '+((p[7]-p[3])/p[5]*100)+'%';im.style.opacity=0;
    logo.appendChild(im);(p[1]=='leaf'?leaves:alm).push({p:p,el:im})});
   alm.sort(function(a,b){return ord(a)-ord(b)});leaves.sort(function(a,b){return ord(a)-ord(b)});
   tx.innerHTML=S.word.split('').map(function(c){return '<span>'+c+'</span>'}).join('');
   var L8=[].slice.call(tx.children),L=100,shift=0,fs=10;
   function set(el,dx,dy,r,s,o){el.style.transform='translate('+dx+'px,'+dy+'px) rotate('+r+'deg) scale('+s+')';el.style.opacity=o}
   return {layout:function(){var W=innerWidth,H=innerHeight;
     var fit=function(h){fs=0.36*h/CAP;tx.style.fontSize=fs+'px';L8.forEach(function(s,i){s.style.marginRight=i<L8.length-1?TRK+'em':'0'});return h*BW/BH+0.24*h*BW/BH+tx.scrollWidth};
     var h=Math.min(H*0.3,W*0.6),w=fit(h);if(w>W*0.84){h*=W*0.84/w;fit(h)}
     L=h*BW/BH;logo.style.width=L+'px';logo.style.height=h+'px';tx.style.marginLeft=0.24*L+'px';
     var base=(fs-(ASC+DESC)*fs)/2+ASC*fs;tx.style.transform='translateY('+(fs/2-(base-CAP*fs/2))+'px)';shift=(0.24*L+tx.offsetWidth)/2},
    frame:function(t){var k=L/BW,th=-90*(1-eo(pr(t,0,1.5))),c=Math.cos(th*Math.PI/180),sn=Math.sin(th*Math.PI/180);
     leaves.forEach(function(q,i){var p=q.p,s=Math.max(0,back(pr(t,i*0.04,1.3),1.2)),vx=p[6]-C[0],vy=p[7]-C[1],nx=C[0]+s*(c*vx-sn*vy),ny=C[1]+s*(sn*vx+c*vy);
      set(q.el,(nx-p[6])*k,(ny-p[7])*k,th,s,cl(pr(t,i*0.04,0.25)))});
     alm.forEach(function(q,j){var a=pr(t,0.8+j*0.08,0.5);set(q.el,0,0,0,0.4+0.6*back(a,1.6),eo(a))});
     var lx=(1-eio(pr(t,1.1,0.85)))*shift,e=eio(pr(t,1.35,0.95));tx.style.clipPath='inset(0 '+((1-e)*100)+'% 0 0)';
     L8.forEach(function(s,i){set(s,(1-e)*(i-3.5)*0.12*fs,0,0,1,1)});
     lock.style.transform='translate(-50%,-50%) translateX('+lx+'px)'}}}};
 }

 // ---------- trace (Фенер) ----------
 function trace(){
  var data=null,imgs=[];
  var ready=fetch(DIR+'logo.json').then(function(r){return r.json()}).then(function(d){data=d;
   imgs=d.p.map(function(p){var im=new Image();im.decoding='async';im.src=DIR+p[0]+'.webp';return im});return Promise.all(imgs.map(dec))});
  return {ready:ready,END:1.72,HOLD:0.6,build:function(lock){
   var W0=data.W,H0=data.H,logo=document.createElement('div');logo.className='lg';logo.style.transformOrigin='50% 50%';lock.appendChild(logo);
   var pic={};data.p.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
    im.style.left=p[1]/W0*100+'%';im.style.top=p[2]/H0*100+'%';im.style.width=p[3]/W0*100+'%';im.style.height=p[4]/H0*100+'%';im.style.opacity=0;logo.appendChild(im);pic[p[0]]=im});
   var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W0+' '+H0);
   svg.setAttribute('fill','none');svg.setAttribute('stroke',S.ink);svg.setAttribute('stroke-width','8');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('stroke-linecap','round');logo.appendChild(svg);
   var ol={};data.ol.forEach(function(o){var p=document.createElementNS(NS,'path');p.setAttribute('d',o.d);svg.appendChild(p);(ol[o.g]=ol[o.g]||[]).push(p)});
   var len=function(p){return p.__L||(p.__L=Math.ceil(p.getTotalLength())+2)};
   // one outline: drawn over [a, a+d] with easing e, then faded out over [fa, fa+0.2]
   function draw(p,t,a,d,e,fa){var L=len(p);p.style.strokeDasharray=L;p.style.strokeDashoffset=L*(1-e(pr(t,a,d)));p.style.opacity=1-pr(t,fa,0.2)}
   return {layout:function(){var W=innerWidth,H=innerHeight,w=Math.min(W*0.84,H*0.3*W0/H0);logo.style.width=w+'px';logo.style.height=w*H0/W0+'px';lock.style.transform='translate(-50%,-50%)'},
    frame:function(t){
     ['h1','h2','h3','h4','h5'].forEach(function(g,i){var a=i*0.1;(ol[g]||[]).forEach(function(p){draw(p,t,a,0.55,p1o,a+0.58)});if(pic[g])pic[g].style.opacity=p1o(pr(t,a+0.4,0.22))});
     (ol.resto||[]).forEach(function(p,j){draw(p,t,0.62+j*0.035,0.26,p1io,1.22)});
     if(pic.resto){pic.resto.style.opacity=t>=0.8?1:0;pic.resto.style.clipPath='inset(0 '+((1-pr(t,0.8,0.45))*100)+'% 0 0)'}
     (ol.shior||[]).forEach(function(p,j){draw(p,t,0.82+j*0.04,0.3,p1io,1.5)});
     if(pic.shior){pic.shior.style.opacity=t>=1.02?1:0;pic.shior.style.clipPath='inset(0 '+((1-pr(t,1.02,0.52))*100)+'% 0 0)'}
     logo.style.transform='scale('+(1+0.06*sio(pr(t,0.05,1.5)))+')'}}}};
 }

 // ---------- drops (Ankara) ----------
 function drops(){
  var data=null,imgs=[];
  var bounce=function(x){var n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
  var ready=fetch(DIR+'logo.json').then(function(r){return r.json()}).then(function(d){data=d;
   imgs=d.p.map(function(p){var im=new Image();im.decoding='async';im.src=DIR+p[0]+'.webp';return im});return Promise.all(imgs.map(dec))});
  return {ready:ready,END:3.9,HOLD:0.5,build:function(lock){
   var BW=data.W,BH=data.H,box=document.createElement('div');box.className='lg';lock.appendChild(box);var E={},L=1000;
   data.p.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
    im.style.left=p[1]/BW*100+'%';im.style.top=p[2]/BH*100+'%';im.style.width=p[3]/BW*100+'%';
    im.style.transformOrigin=((p[5]-p[1])/p[3]*100)+'% '+((p[6]-p[2])/p[4]*100)+'%';im.style.opacity=0;box.appendChild(im);E[p[0]]=im});
   function set(n,dx,dy,r,s,o,clip){var e=E[n],k=L/BW;if(!e)return;e.style.transform='translate('+dx*k+'px,'+dy*k+'px) rotate('+r+'deg) scale('+s+')';e.style.opacity=o;e.style.clipPath=clip||'none'}
   var DR=['drop1','drop2','drop3','drop4'],LT=['l1','l2','l3','l4','l5'],WS=[[1.0,0.6],[1.5,0.35],[1.75,0.35],[2.0,0.35],[2.25,0.45]];
   return {layout:function(){var W=innerWidth,H=innerHeight,w=Math.min(W*0.86,H*0.34*BW/BH);L=w;box.style.width=w+'px';box.style.height=w*BH/BW+'px';lock.style.transform='translate(-50%,-50%)'},
    frame:function(t){
     var b=pr(t,0,0.75);set('body',0,40*(1-eo(b)),0,0.6+0.4*back(b,1.4),cl(b*3));
     var r=eio(pr(t,0.35,0.7));set('red',0,0,0,1,cl(r*4),'inset(0 0 '+(1-r)*100+'% 0)');
     DR.forEach(function(n,i){var a=pr(t,0.6+i*0.12,0.75);set(n,0,-260*(1-bounce(a)),0,1,cl(a*5))});
     LT.forEach(function(n,i){var e=eio(pr(t,WS[i][0],WS[i][1]));set(n,0,0,0,1,e>0?1:0,'inset(-5% '+(1-e)*100+'% -5% -5%)')});
     var d=pr(t,2.7,0.4);set('dots',0,0,0,Math.max(0,back(d,2.2)),cl(d*4));
     var y=eo(pr(t,3.0,0.5));set('by',0,30*(1-y),0,1,y);
     var g=pr(t,3.1,0.8);set('badge',0,0,-120*(1-eo(g)),0.5+0.5*back(g,1.5),cl(g*3))}}}};
 }

 // ---------- plate (Zaman) ----------
 function plate(){
  var data=null,imgs=[],pimg=null;
  var ready=fetch(DIR+'logo.json').then(function(r){return r.json()}).then(function(d){data=d;
   pimg=new Image();pimg.decoding='async';pimg.src=DIR+'plate.webp';var mimg=new Image();mimg.src=DIR+'mask.webp';
   imgs=d.p.map(function(p){var im=new Image();im.decoding='async';im.src=DIR+p[0]+'.webp';return im});return Promise.all(imgs.concat([pimg,mimg]).map(dec))});
  return {ready:ready,END:5.7,HOLD:0.4,build:function(lock){
   var W=data.W,box=document.createElement('div');box.className='lg';lock.appendChild(box);var E={},L=1000;
   var pl=pimg.cloneNode();pl.alt='';pl.draggable=false;pl.style.left='0';pl.style.top='0';pl.style.width='100%';pl.style.height='100%';pl.style.opacity=0;box.appendChild(pl);
   data.p.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
    im.style.left=p[1]/W*100+'%';im.style.top=p[2]/W*100+'%';im.style.width=p[3]/W*100+'%';
    im.style.transformOrigin=((p[5]-p[1])/p[3]*100)+'% '+((p[6]-p[2])/p[4]*100)+'%';im.style.opacity=0;box.appendChild(im);E[p[0]]=im});
   E.cres.style.transformOrigin='50% 50%';
   var sh=document.createElement('div'),mu='url('+DIR+'mask.webp) 0 0/100% 100%';
   sh.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;background:linear-gradient(105deg,transparent 40%,rgba(255,236,190,.75) 50%,transparent 60%) no-repeat;background-size:300% 100%';
   sh.style.webkitMask=mu;sh.style.mask=mu;box.appendChild(sh);
   function set(n,dx,dy,r,s,o,clip,glow){var e=E[n],k=L/W;if(!e)return;
    e.style.transform='translate('+dx*k+'px,'+dy*k+'px) rotate('+r+'deg) scale('+s+')';e.style.opacity=o;e.style.clipPath=clip||'none';
    e.style.filter=glow>0.01?'drop-shadow(0 0 '+(14*k*glow).toFixed(1)+'px rgba(255,186,90,'+(0.55*glow).toFixed(2)+'))':'none'}
   return {layout:function(){var w=Math.min(innerWidth*0.94,innerHeight*0.62);L=w;box.style.width=w+'px';box.style.height=w+'px';lock.style.transform='translate(-50%,-50%)'},
    frame:function(t){
     var glow=1-eio(pr(t,3.3,1.2));
     var c=eio(pr(t,0.2,1.3)),ang=c*270,m='conic-gradient(from 140deg at 50% 50%,#000 '+ang+'deg,transparent '+(ang+0.01)+'deg)';
     E.cres.style.webkitMaskImage=m;E.cres.style.maskImage=m;set('cres',0,0,0,1,c>0?1:0,null,glow);
     var f=eo(pr(t,0.9,1.2));set('flower',0,0,-120*(1-f),0.45+0.55*back(pr(t,0.9,1.2),1.2),cl(pr(t,0.9,0.4)),null,glow);
     ['Z','A1','M','A2','N'].forEach(function(n,i){var a=pr(t,1.7+i*0.11,0.7);set(n,0,60*(1-eo(a)),0,1,cl(a*2.2),null,glow)});
     var kn=back(pr(t,2.55,0.5),1.8);set('knot',0,0,0,Math.max(0,kn),cl(pr(t,2.55,0.15)),null,glow);
     var l=eio(pr(t,2.7,0.6));set('lineL',0,0,0,1,l>0?1:0,'inset(-50% 0 -50% '+(1-l)*100+'%)',glow);set('lineR',0,0,0,1,l>0?1:0,'inset(-50% '+(1-l)*100+'% -50% 0)',glow);
     var g=eo(pr(t,3.0,0.7));set('tag',0,0,0,1,g>0?1:0,'inset(-30% '+(1-g)*50+'% -30% '+(1-g)*50+'%)',glow);
     var p=eio(pr(t,3.3,1.3)),R=-30+p*160,pm='radial-gradient(circle at 50% 42%,#000 '+R+'%,transparent '+(R+30)+'%)';
     pl.style.webkitMaskImage=pm;pl.style.maskImage=pm;pl.style.opacity=p>0?1:0;
     var s=pr(t,4.5,1.2);sh.style.backgroundPosition=(130-160*s)+'% 0';sh.style.opacity=s>0&&s<1?1:0}}}};
 }

 // ---------- board (Али-Баба, Asmo, Lazzat, Хурма, Аянт) ----------
 function board(){
  var data=null,imgs=[];
  var bounce=function(x){var n=7.5625,d=2.75;return x<1/d?n*x*x:x<2/d?n*(x-=1.5/d)*x+.75:x<2.5/d?n*(x-=2.25/d)*x+.9375:n*(x-=2.625/d)*x+.984375};
  var ENDS={alibaba:4.3,asmo:3.1,lazzat:2.85,hurma:2.9,ayant:2.6};
  var R={ready:fetch(DIR+'logo.json').then(function(r){return r.json()}).then(function(d){data=d;R.END=ENDS[d.key]||3;
   imgs=d.p.map(function(p){var im=new Image();im.decoding='async';im.src=DIR+p[0]+'.webp';return im});
   var all=imgs.slice();if(d.shine){var m=new Image();m.src=DIR+'mask.webp';all.push(m)}return Promise.all(all.map(dec))}),END:3,HOLD:0.6,
  build:function(lock){
   var W=data.W,box=document.createElement('div');box.className='lg';lock.appendChild(box);var E={},L=1000;
   var inner=document.createElement('div');inner.style.cssText='position:absolute;inset:0;transform:translateY('+(data.dy/W*100)+'%)';box.appendChild(inner);
   data.p.forEach(function(p,i){var im=imgs[i].cloneNode();im.alt='';im.draggable=false;
    im.style.left=p[1]/W*100+'%';im.style.top=p[2]/W*100+'%';im.style.width=p[3]/W*100+'%';
    im.style.transformOrigin=((p[5]-p[1])/p[3]*100)+'% '+((p[6]-p[2])/p[4]*100)+'%';im.style.opacity=0;inner.appendChild(im);E[p[0]]={el:im,p:p}});
   var sh=null;if(data.shine){sh=document.createElement('div');var mu='url('+DIR+'mask.webp) 0 0/100% 100%';
    sh.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(105deg,transparent 42%,rgba(255,250,225,.85) 50%,transparent 58%) no-repeat;background-size:300% 100%';
    sh.style.webkitMask=mu;sh.style.mask=mu;inner.appendChild(sh)}
   if(E.dome)E.dome.el.style.transformOrigin='50% 100%';
   function set(n,dx,dy,r,s,o,clip,sx){var q=E[n],k=L/W;if(!q)return;var e=q.el;
    e.style.transform='translate('+dx*k+'px,'+dy*k+'px) rotate('+r+'deg) scale('+(sx!=null?sx+','+s:s)+')';e.style.opacity=o;e.style.clipPath=clip||'none'}
   function names(re){return Object.keys(E).filter(function(n){return re.test(n)}).sort(function(a,b){return E[a].p[1]-E[b].p[1]})}
   var F={
    alibaba:function(t){
     var r=eo(pr(t,0,1.0));set('ring',0,0,-90*(1-r),0.7+0.3*r,r);
     var b=eo(pr(t,0.5,0.9));set('bld',0,120*(1-b),0,1,cl(b*2),'inset(-5% -5% -5% -5%)');
     var w=eio(pr(t,1.2,1.1));set('script',0,0,0,1,w>0?1:0,'inset(-10% '+(1-w)*100+'% -10% -5%)');
     var e=eo(pr(t,2.1,0.6));set('rest',0,40*(1-e),0,1,e);
     var o=back(pr(t,2.5,0.6),1.6);set('orn',0,0,0,Math.max(0,o),cl(pr(t,2.5,0.2)),null,Math.max(0,o));
     if(sh){var s=pr(t,3.2,1.1);sh.style.backgroundPosition=(130-160*s)+'% 0';sh.style.opacity=s>0&&s<1?1:0}},
    asmo:function(t){
     var d=eo(pr(t,0,0.7));set('disc',0,0,0,0.8+0.2*back(pr(t,0,0.7),1.4),d);
     var o=back(pr(t,0.4,0.9),1.3);set('orn',0,0,-90*(1-eo(pr(t,0.4,0.9))),Math.max(0,0.4+0.6*o),cl(pr(t,0.4,0.3)));
     names(/^(A|s|m|o)$/).forEach(function(n,i){var e=back(pr(t,1.1+i*0.12,0.6),1.5);set(n,0,90*(1-e),0,1,cl(pr(t,1.1+i*0.12,0.25)))});
     var g=eo(pr(t,1.9,0.7));set('tag',0,0,0,1,g,'inset(-20% '+(1-g)*50+'% -20% '+(1-g)*50+'%)');
     var l=back(pr(t,2.4,0.5),2);set('lotus',0,0,0,Math.max(0,l),cl(pr(t,2.4,0.15)));
     var ln=eio(pr(t,2.5,0.6));set('lineL',(1-ln)*80,0,0,1,ln,'inset(0 0 0 '+(1-ln)*100+'%)');set('lineR',-(1-ln)*80,0,0,1,ln,'inset(0 '+(1-ln)*100+'% 0 0)')},
    lazzat:function(t){
     var d=back(pr(t,0,0.8),1.2);set('dome',0,0,0,Math.max(0,d),cl(pr(t,0,0.2)),null,1);
     names(/^z\d$/).forEach(function(n,i){var a=pr(t,0.7+i*0.1,0.7);set(n,0,-420*(1-bounce(a)),0,1,cl(a*4))});
     var b=eio(pr(t,1.7,0.5));set('bar',0,0,0,1,cl(b*3),null,b);
     var e1=eo(pr(t,2.1,0.6)),e2=eo(pr(t,2.25,0.6));set('besh',-300*(1-e1),0,0,1,e1);set('barm',300*(1-e2),0,0,1,e2)},
    hurma:function(t){
     var w=eio(pr(t,0,1.3));set('emb',0,0,0,1,w>0?1:0,'inset(-5% -5% '+(1-w)*105+'% -5%)');
     names(/^L\d$/).forEach(function(n,i){var a=eo(pr(t,1.0+i*0.12,0.8)),cx=E[n].p[5]-500;set(n,cx*0.35*(1-a),0,0,1,a)});
     var g=eo(pr(t,2.1,0.7));set('tag',0,25*(1-g),0,1,g)},
    ayant:function(t){
     var r=eio(pr(t,0,1.1)),q=E.ring;if(q){var m='conic-gradient(from 180deg,#000 '+(r*360)+'deg,transparent '+(r*360)+'deg)';q.el.style.webkitMaskImage=m;q.el.style.maskImage=m;q.el.style.opacity=1}
     var a=back(pr(t,0.7,0.8),1.4);set('A',0,160*(1-a),0,1,cl(pr(t,0.7,0.25)),'inset(-30% -5% 0 -5%)');
     names(/^L\d$/).forEach(function(n,i){var e=eo(pr(t,1.4+i*0.12,0.6));set(n,0,0,0,1,e,'inset(-5% '+(1-e)*100+'% -5% 0)')});
     var l=eio(pr(t,2.0,0.6));set('line',0,0,0,1,cl(l*3),null,l)}
   };
   var f=F[data.key]||F.alibaba;
   return {layout:function(){var w=Math.min(innerWidth*0.86,innerHeight*0.56);L=w;box.style.width=w+'px';box.style.height=w+'px';lock.style.transform='translate(-50%,-50%)'},frame:f}}};
  return R;
 }

 var A=S.type==='trace'?trace():S.type==='drops'?drops():S.type==='plate'?plate():S.type==='board'?board():bloom();
 // test notes (temporary): if the pictures did not come in time, the guest page records it (see k_diag)
 var t00=performance.now(),dg=function(e,i){try{window.KafeDiag&&KafeDiag(e,i)}catch(x){}};
 A.ready.then(function(){dg('intro-ready',{type:S.type,ms:Math.round(performance.now()-t00)})},function(){dg('intro-fail',{type:S.type})});
 var on=null;
 function play(){
  if(on||!document.body)return;
  var ov=document.createElement('div');ov.id='kin';ov.setAttribute('role','img');ov.setAttribute('aria-label',S.word||B.title);
  var lock=document.createElement('div');lock.className='lk';ov.appendChild(lock);document.body.appendChild(ov);
  var raf=0,t0=0,done=false,timer=0,R=null;
  function finish(){if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(timer);ov.classList.add('out');setTimeout(function(){ov.remove();on=null},FADE+40)}
  ov.addEventListener('pointerdown',finish);
  on={finish:finish};
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var go=function(){if(done)return;R=A.build(lock);R.layout();
   if(still){R.frame(A.END);timer=setTimeout(finish,1000);return}
   R.frame(0);t0=performance.now();
   var tick=function(now){var t=(now-t0)/1000;R.frame(Math.min(t,A.END));if(t>=A.END+A.HOLD){finish();return}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)};
  var gave=false;timer=setTimeout(function(){if(!gave){gave=true;dg('intro-slow',{type:S.type,wait:WAIT});finish()}},WAIT);
  A.ready.then(function(){if(gave||done)return;gave=true;clearTimeout(timer);go()},function(){if(!gave){gave=true;finish()}});
 }
 window.KafeIntro={play:play};
 // the guest page sets this just before it moves to a table it read from a sticker: that is not a new visit
 var skip=false;try{skip=sessionStorage.getItem('kafe-intro-skip')==='1';sessionStorage.removeItem('kafe-intro-skip')}catch(e){}
 if(!skip){if(document.body)play();else document.addEventListener('DOMContentLoaded',play)}
 var hid=0;
 document.addEventListener('visibilitychange',function(){if(document.hidden){hid=Date.now();return}if(hid)play();hid=0});
})();
