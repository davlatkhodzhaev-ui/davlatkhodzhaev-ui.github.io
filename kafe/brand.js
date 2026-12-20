// Which look a cafe shows: tab and phone icons, the app card, the opening animation, its own pictures.
// Cafes not listed in CAFE get none of it (the pages still work, with the logo and colour from the database).
// The sample cafe (slug "demo") is shown as Мараканд now (the first look, restored). To show it as another kept look:
//   1) CAFE: demo:'<look>';  2) copy brand/<look>/manifest.webmanifest over m/demo.webmanifest;
//   3) in the database: name, logo, colour —
//      Мараканд: 'Мараканд', '/kafe/img/marakand-mark.png', '8E4F47';  Фенер: 'Фенер', '/kafe/brand/fener/mark.png', '91694E';
//      Ankara: 'Ankara', '/kafe/brand/ankara/mark.png', 'D7262A';  Zaman: 'Zaman', '/kafe/brand/zaman/mark.png', '966C34';
//      Али-Баба: 'Али-Баба', '/kafe/brand/alibaba/mark.png', '916F29';
//      Asmo: 'Asmo', '/kafe/brand/asmo/mark.png', '3C3A07'.
(function(){
 var BRANDS={
  marakand:{title:'Мараканд',ico:['img/marakand-32.png','img/marakand-192.png','img/marakand-180.png'],
   intro:{type:'bloom',dir:'intro/marakand/',word:'MARAKAND',color:'#B85442',bg:'#FCF3E6'}},
  fener:{title:'Фенер',ico:['brand/fener/32.png','brand/fener/192.png','brand/fener/180.png'],pickup:'brand/fener/k-pickup.jpg',
   intro:{type:'trace',dir:'brand/fener/',word:'фенер',ink:'#91694E',bg:'#F0EFEA'}},
  ankara:{title:'Ankara',ico:['brand/ankara/32.png','brand/ankara/192.png','brand/ankara/180.png'],pickup:'brand/ankara/k-pickup.jpg',
   intro:{type:'drops',dir:'brand/ankara/',word:'Ankara by Kelechek',bg:'#555D67'}},
  zaman:{title:'Zaman',ico:['brand/zaman/32.png','brand/zaman/192.png','brand/zaman/180.png'],pickup:'brand/zaman/k-pickup.jpg',
   intro:{type:'plate',dir:'brand/zaman/',word:'Zaman — вкус времени',bg:'#1A0C03'}},
  alibaba:{title:'Али-Баба',ico:['brand/alibaba/32.png','brand/alibaba/192.png','brand/alibaba/180.png'],pickup:'brand/alibaba/k-pickup.jpg',
   intro:{type:'board',dir:'brand/alibaba/',word:'Али-Баба ресторан',bg:'#FFFFFF'}},
  asmo:{title:'Asmo',ico:['brand/asmo/32.png','brand/asmo/192.png','brand/asmo/180.png'],pickup:'brand/asmo/k-pickup.jpg',
   intro:{type:'board',dir:'brand/asmo/',word:'Asmo — встречаем с уютом',bg:'#FFFFFF'}}
 };
 var CAFE=window.KAFE_BRANDMAP||{demo:'marakand'}, CARD={demo:1};   // CARD: cafes that have their own app card (m/<slug>.webmanifest)
 var me=document.currentScript, root=me?me.src.replace(/brand\.js[^\/]*$/,''):'', guest=!!me&&me.getAttribute('data-page')==='guest';
 var c=(new URLSearchParams(location.search).get('c')||(guest?'demo':'')).toLowerCase().replace(/[^a-z0-9-]/g,'');
 var b=BRANDS[CAFE[c]]; window.KAFE_BRAND=b?{root:root,intro:b.intro,title:b.title}:null; if(!b)return;
 var h=document.head,add=function(rel,u,s){var l=document.createElement('link');l.rel=rel;l.href=u;if(s)l.setAttribute('sizes',s);h.appendChild(l)};
 add('icon',root+b.ico[0],'32x32');add('icon',root+b.ico[1],'192x192');add('apple-touch-icon',root+b.ico[2]);
 if(guest&&CARD[c]){add('manifest',root+'m/'+c+'.webmanifest');var t=document.createElement('meta');t.name='apple-mobile-web-app-title';t.content=b.title;h.appendChild(t)}
 if(b.pickup){var st=document.createElement('style');st.textContent='html .tyc.k-pickup{background-image:url('+root+b.pickup+')}';h.appendChild(st)}
})();
