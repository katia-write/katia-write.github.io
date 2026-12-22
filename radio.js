// Пластинка + плеер Spotify (официальный iFrame API, тёмная тема).
// Нажатие на пластинку = играть/пауза; пластинка крутится, когда играет музыка.
(function(){
var root=document.querySelector('.radio');if(!root)return;
var box=root.querySelector('.r-spot'),ctl=null,playing=false;
var dock=/dock/.test(location.search);if(dock)document.documentElement.classList.add('dock');if(/h=152/.test(location.search))document.documentElement.classList.add('h152');
var H=dock?(/h=152/.test(location.search)?152:352):root.classList.contains('mini')?380:420;
function fallback(){if(ctl||!box.isConnected)return;var f=document.createElement('iframe');
 f.src='https://open.spotify.com/embed/playlist/1op2MZL8m6h7RuSprFEht3?utm_source=generator&theme=0';
 f.className='r-spot';f.height=H;f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';box.replaceWith(f)}
window.onSpotifyIframeApiReady=function(API){
 API.createController(box,{uri:'spotify:playlist:1op2MZL8m6h7RuSprFEht3',width:'100%',height:H,theme:'dark'},function(c){
  ctl=c;
  var f=root.querySelector('.r-side iframe');
  if(f){f.classList.add('r-spot');if(!/theme=0/.test(f.src))f.src=f.src+(f.src.indexOf('?')<0?'?':'&')+'theme=0'}
  c.addListener('playback_update',function(e){var was=playing;playing=!e.data.isPaused;if(playing)tell('gph-pause');if(was!==playing)tell({smPlay:playing});root.classList.toggle('on',playing)});
  /* открыто с двери «Музыка»: пробуем запустить сразу (браузер может попросить одно нажатие) */
  if(/autoplay/.test(location.search))c.addListener('ready',function(){try{c.play()}catch(x){}});
 });
};
function tell(m){try{var o=window.opener||(parent!==window?parent:null);if(o)o.postMessage(m,'*')}catch(x){}}
window.addEventListener('message',function(e){if(!ctl)return;if(e.data==='sm-toggle')ctl.togglePlay();if(e.data==='sm-pause')ctl.pause()});
window.addEventListener('pagehide',function(){tell({smPlay:false,smClosed:true})});
root.querySelector('.r-deck').addEventListener('click',function(){
 if(ctl){ctl.togglePlay()}else{root.classList.toggle('on')}
});
var s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;s.onerror=fallback;document.head.appendChild(s);
setTimeout(fallback,8000);
})();
