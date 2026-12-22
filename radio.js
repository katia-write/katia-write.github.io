// Радиоприёмник Сан-Мэдисона: плеер YouTube (видимый, не меньше 200×200 — по правилам YouTube) + свои кнопки
(function(){
var LIST='PLN57chFKdukA';
var root=document.querySelector('.radio');if(!root)return;
var $=function(s){return root.querySelector(s)};
var title=$('.r-title'),num=$('.r-num'),needle=$('.r-needle'),play=$('.r-play'),pl=null,timer=null;
window.onYouTubeIframeAPIReady=function(){
 pl=new YT.Player($('.r-screen div'),{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',
  playerVars:{listType:'playlist',list:LIST,rel:0,modestbranding:1,playsinline:1,autoplay:root.dataset.autoplay?1:0},
  events:{onReady:upd,onStateChange:function(e){root.classList.toggle('on',e.data===1);upd()}}});
};
function upd(){if(!pl||!pl.getVideoData)return;var d=pl.getVideoData()||{};
 title.textContent=d.title||'Плейлист к книге';var a=pl.getPlaylist&&pl.getPlaylist(),i=pl.getPlaylistIndex&&pl.getPlaylistIndex();
 num.textContent=a&&a.length?('пластинка '+(i+1)+' из '+a.length):'';
 clearInterval(timer);timer=setInterval(function(){var t=pl.getCurrentTime(),D=pl.getDuration();needle.style.left=(D?Math.min(100,t/D*100):0)+'%'},500)}
play.addEventListener('click',function(){if(!pl)return;pl.getPlayerState()===1?pl.pauseVideo():pl.playVideo()});
$('.r-prev').addEventListener('click',function(){pl&&pl.previousVideo()});
$('.r-next').addEventListener('click',function(){pl&&pl.nextVideo()});
$('.r-dial').addEventListener('click',function(e){if(!pl)return;var r=this.getBoundingClientRect();pl.seekTo(pl.getDuration()*(e.clientX-r.left)/r.width,true)});
var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
})();
