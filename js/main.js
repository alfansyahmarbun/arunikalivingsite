(function(){
var nav=document.getElementById('nav'),menu=document.getElementById('menu');
function s(){nav.classList.toggle('solid',window.scrollY>60)}
window.addEventListener('scroll',s,{passive:true});s();
var bg=document.getElementById('burger');
function tog(o){menu.classList.toggle('open',o);bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''}
bg.addEventListener('click',function(){tog(!menu.classList.contains('open'))});
menu.addEventListener('click',function(e){if(e.target.tagName==='A')tog(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});
var fb=document.querySelectorAll('.filters button'),cs=document.querySelectorAll('#pg .pj');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cs.forEach(function(c){c.hidden=!(b.dataset.f==='all'||c.dataset.c===b.dataset.f)})})});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
els.forEach(function(e){io.observe(e)});
}else{els.forEach(function(e){e.classList.add('in')})}
var fm=document.getElementById('form');if(fm)fm.addEventListener('submit',function(e){
e.preventDefault();var f=e.target;
var t='Halo Arunika Living, saya '+f.nama.value+' ('+f.hp.value+'). Saya tertarik dengan '+f.jenis.value+'. '+f.pesan.value;
window.open('https://wa.me/6281234567890?text='+encodeURIComponent(t),'_blank');
});
})();
