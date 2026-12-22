// Пластинка + плеер Spotify (официальный iFrame API): пластинка крутится, когда играет музыка
(function(){
var root=document.querySelector('.radio');if(!root)return;
var box=root.querySelector('.r-spot');
window.onSpotifyIframeApiReady=function(API){
 API.createController(box,{uri:'spotify:playlist:1op2MZL8m6h7RuSprFEht3',width:'100%',height:root.classList.contains('mini')?380:420,theme:0},function(c){
  c.addListener('playback_update',function(e){root.classList.toggle('on',!e.data.isPaused&&e.data.position>=0)});
 });
};
var s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;document.head.appendChild(s);
})();
