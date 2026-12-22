/* Патефон: фоновый нуарный джаз (свои mp3, Pixabay Content License) */
(function(){
  var base=(document.currentScript&&document.currentScript.src||'').replace(/jazz\.js.*$/,'');
  /* порядок: медленно → свинг → быстро → тихо затухает → по кругу */
  var T=[{f:'audio/midnight-mystery.mp3?v=3',t:'Midnight Mystery'},{f:'audio/rainy-night.mp3?v=3',t:'Rainy Night Swing'},{f:'audio/dancing-in-smoke.mp3?v=3',t:'Dancing in Smoke'},{f:'audio/smoke-jazz.mp3?v=3',t:'Smoke Jazz'}];
  var css='.gph{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));z-index:25;display:flex;align-items:center;gap:8px;font:12px/1.2 "PT Mono","Courier New",monospace;color:#f8dc8e}'+
  '.gph-b{position:relative;width:62px;height:62px;border-radius:50%;border:1px solid #c08a3e88;background:radial-gradient(circle at 40% 35%,#1a2744,#0a1120 70%);cursor:pointer;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 0 3px #0a112099;transition:box-shadow .4s,transform .2s;-webkit-tap-highlight-color:transparent}'+
  '.gph-b:hover{transform:scale(1.05);box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 16px #f3c66b66}'+
  '.gph-b svg{position:absolute;inset:0;width:100%;height:100%}'+
  ''+
  ''+
  '.gph.on .gph-b{box-shadow:0 6px 18px rgba(0,0,0,.45),0 0 18px #f3c66b88,0 0 0 3px #0a112099}'+
  '.gph-b::before{content:"";position:absolute;inset:-6px;border-radius:50%;border:1px solid #f3c66b;opacity:0;animation:gphping 3.2s ease-out infinite}.gph.on .gph-b::before,.gph.used .gph-b::before{display:none}'+
  '.gph-i{display:grid;gap:3px;background:#0a1120e6;border:1px solid #c08a3e55;border-radius:10px;padding:7px 10px;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;transition:max-width .5s,opacity .4s,padding .4s;padding-left:0;padding-right:0;border-width:0}'+
  '.gph.open .gph-i{max-width:230px;opacity:1;padding:7px 10px;border-width:1px}'+
  '.gph-t{color:#f1e6d2;font-style:italic;font-family:"Old Standard TT",Georgia,serif;font-size:14px}'+
  '.gph-r{display:flex;gap:10px;align-items:center}.gph-r button{background:none;border:0;color:#f8dc8e;font:inherit;cursor:pointer;padding:2px 0;letter-spacing:.04em}.gph-r button:hover{color:#fff3da}'+
  '.gph-hint{position:absolute;left:70px;bottom:20px;white-space:nowrap;color:#f8dc8e;text-shadow:0 1px 3px #0a1120;pointer-events:none;transition:opacity .4s}.gph.open .gph-hint,.gph.used .gph-hint{opacity:0}'+
  '.nts path{opacity:0}.gph-on .nts path{animation:gfly 2.6s ease-in-out infinite}.gph-on .nts .n2{animation-delay:1.3s}@keyframes gfly{0%{opacity:0;transform:translate(0,6px)}25%{opacity:1}80%{opacity:.8}100%{opacity:0;transform:translate(-6px,-10px) rotate(-12deg)}}.gph-b svg{inset:4px!important;width:calc(100% - 8px)!important;height:calc(100% - 8px)!important}'+
  '@keyframes gphspin{to{transform:rotate(360deg)}}@keyframes gphping{0%{transform:scale(.9);opacity:.7}70%,100%{transform:scale(1.35);opacity:0}}'+
  '@media(max-width:719px){.gph-b{width:54px;height:54px}.gph-hint{left:62px;bottom:17px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var w=document.createElement('div');w.className='gph';
  w.innerHTML='<button class="gph-b" type="button" aria-label="Патефон: включить джаз"><svg viewBox="-6 -6 92 88" fill="none" stroke="#d9ad62" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="color:#d9ad62"><defs><mask id="gmk1" maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="76"><image href="'+base+'img/gramophone.png?v=2" x="2" y="0" width="66" height="76" preserveAspectRatio="xMidYMid meet"/></mask></defs><rect width="80" height="76" fill="currentColor" stroke="none" mask="url(#gmk1)"/><g class="nts" fill="currentColor" stroke="none" transform="translate(50 -4)"><path class="n1" d="M14 30v-9l6-1.6v8a2.2 2.2 0 1 1-1.4-2v-4.6l-3.2.9v6.8a2.2 2.2 0 1 1-1.4-2z"/><path class="n2" d="M30 22v-8a2.2 2.2 0 1 0 1.4 2v-5l3 1v-1.6l-4.4-1.4z"/></g></svg></button>'+
   '<span class="gph-hint">включить джаз</span>'+
   '<div class="gph-i"><span class="gph-t"></span><span class="gph-r"><button type="button" data-a="p">❚❚ пауза</button><button type="button" data-a="n">следующая »</button></span></div>';
  document.body.appendChild(w);
  /* главная: пятый значок у арки — патефон */
  var hero=document.querySelector('section.hero'),hb=null;
  if(hero){
    hb=document.createElement('button');hb.type='button';hb.className='deco d7 hot';hb.setAttribute('aria-label','Включить музыку');hb.dataset.label='Музыка';
    hb.innerHTML='<svg viewBox="0 0 80 76" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><defs><mask id="gmk2" maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="76"><image href="'+base+'img/gramophone.png?v=2" x="2" y="0" width="66" height="76" preserveAspectRatio="xMidYMid meet"/></mask></defs><rect width="80" height="76" fill="currentColor" stroke="none" mask="url(#gmk2)"/><g class="nts" fill="currentColor" stroke="none" transform="translate(50 -4)"><path class="n1" d="M14 30v-9l6-1.6v8a2.2 2.2 0 1 1-1.4-2v-4.6l-3.2.9v6.8a2.2 2.2 0 1 1-1.4-2z"/><path class="n2" d="M30 22v-8a2.2 2.2 0 1 0 1.4 2v-5l3 1v-1.6l-4.4-1.4z"/></g></svg>';
    hero.appendChild(hb);
    var cs=document.createElement('style');cs.textContent='.hero .deco.d7{position:absolute;width:62px;z-index:3}.hero .d7 svg{rotate:-4deg}@media(min-width:1000px){.hero .d2{top:calc(120px + var(--A)*.18)!important}.hero .d4{top:calc(120px + var(--A)*1.14)!important}}.gph-home .gph{opacity:0;pointer-events:none;transform:translateY(12px);transition:opacity .4s,transform .4s}.gph-home.gph-away.gph-started .gph{opacity:1;pointer-events:auto;transform:none}@media(max-width:719px){.hero .deco.d7{width:44px}}';document.head.appendChild(cs);
    document.documentElement.classList.add('gph-home');
    var d2=hero.querySelector('.d2'),d4=hero.querySelector('.d4');
    /* между «Героями» и «Путеводителем» справа от арки */
    function pos(){if(!d2||!d4)return;var art=hero.querySelector('.art');if(innerWidth<1000&&art){var at=art.getBoundingClientRect().top-hero.getBoundingClientRect().top,ah=art.offsetHeight;d2.style.setProperty('top',Math.round(at+ah*.08)+'px','important');d4.style.setProperty('top',Math.round(at+ah*.70)+'px','important')}else{d2.style.removeProperty('top');d4.style.removeProperty('top')}var t2=d2.offsetTop+d2.offsetHeight,t4=d4.offsetTop;hb.style.left=Math.round((d2.offsetLeft+d4.offsetLeft)/2+(d2.offsetWidth+d4.offsetWidth)/4-hb.offsetWidth/2)+'px';hb.style.top=Math.round((t2+t4)/2-hb.offsetHeight/2+6)+'px'}
    pos();addEventListener('resize',pos);addEventListener('load',pos);
    hb.addEventListener('click',function(e){e.stopPropagation();a.paused?play():a.pause()});
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){document.documentElement.classList.toggle('gph-away',!en[0].isIntersecting)}).observe(hb);
  }
  var a=new Audio(),i=+(sessionStorage.gphI||0)%T.length,btn=w.querySelector('.gph-b'),tt=w.querySelector('.gph-t'),pb=w.querySelector('[data-a=p]');
  a.preload='none';var V=.55;a.volume=V;
  function load(k){i=(k+T.length)%T.length;a.src=base+T[i].f;tt.textContent='♪ '+T[i].t;sessionStorage.gphI=i}
  var leaving=false;
  function ui(){if(leaving)return;var on=!a.paused;w.classList.toggle('on',on);pb.textContent=on?'❚❚ пауза':'▶ играть';btn.setAttribute('aria-label',on?'Патефон: пауза':'Патефон: включить джаз');document.documentElement.classList.toggle('gph-on',on);if(on)document.documentElement.classList.add('gph-started');if(hb){hb.dataset.label=on?'Пауза':'Музыка';hb.setAttribute('aria-label',on?'Пауза':'Включить музыку')}sessionStorage.gphOn=on?1:0}
  function play(){w.classList.add('open','used');var p=a.play();if(p&&p.catch)p.catch(function(){a.pause();w.classList.remove('on');document.documentElement.classList.remove('gph-on');pb.textContent='▶ играть';if(hb)hb.dataset.label='Музыка'})}
  load(i);
  btn.addEventListener('click',function(){a.paused?play():a.pause()});
  pb.addEventListener('click',function(){a.paused?play():a.pause()});
  w.querySelector('[data-a=n]').addEventListener('click',function(){load(i+1);play()});
  /* мягкие переходы: последние 3 с затихает, новый трек вступает плавно */
  a.addEventListener('timeupdate',function(){var r=a.duration-a.currentTime;a.volume=V*Math.max(0,Math.min(1,r/3,(a.currentTime+.2)/2))});
  a.addEventListener('ended',function(){load(i+1);play()});
  a.addEventListener('play',ui);a.addEventListener('pause',ui);
  setInterval(function(){if(!a.paused)sessionStorage.gphT=a.currentTime},2000);
  /* если музыка играла на прошлой странице — продолжаем с того же места */
  if(sessionStorage.gphOn=='1'){a.preload='auto';var t=+sessionStorage.gphT||0;a.addEventListener('loadedmetadata',function(){try{a.currentTime=t}catch(e){}},{once:true});w.classList.add('used','open');document.documentElement.classList.add('gph-started');play()}
  /* уход со страницы: браузер сам ставит паузу, это не «выключить» */
  addEventListener('pagehide',function(){if(!a.paused){sessionStorage.gphT=a.currentTime;sessionStorage.gphOn=1}leaving=true});
  /* вернулись кнопкой «Назад»: продолжаем с того места, где играло на другой странице */
  addEventListener('pageshow',function(e){if(!e.persisted)return;leaving=false;var k=+(sessionStorage.gphI||0)%T.length;
    if(sessionStorage.gphOn=='1'){if(k!==i)load(k);var t=+sessionStorage.gphT||0;try{if(Math.abs(a.currentTime-t)>1)a.currentTime=t}catch(x){}play()}else{a.pause()}ui()});
  /* не играть одновременно со Spotify-окном */
  window.addEventListener('message',function(e){if(e.data==='gph-pause')a.pause()});
})();
