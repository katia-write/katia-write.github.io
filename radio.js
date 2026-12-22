// Пластинка + плеер Spotify (тёмная тема). Пластинка начинает крутиться, когда человек нажимает в плеере.
(function(){
var root=document.querySelector('.radio');if(!root)return;
var box=root.querySelector('.r-spot');
var f=document.createElement('iframe');
f.src='https://open.spotify.com/embed/playlist/1op2MZL8m6h7RuSprFEht3?utm_source=generator&theme=0';
f.className='r-spot';f.loading='lazy';f.title='Плейлист к книге в Spotify';
f.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
f.height=root.classList.contains('mini')?380:420;
box.replaceWith(f);
window.addEventListener('blur',function(){setTimeout(function(){if(document.activeElement===f)root.classList.toggle('on')},0)});
window.addEventListener('focus',function(){});
root.querySelector('.r-deck').addEventListener('click',function(){root.classList.toggle('on')});
})();
